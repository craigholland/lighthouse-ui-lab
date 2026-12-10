import { useCallback, useEffect, useRef, useState } from "react";
import { GrafloriaFlow } from "@grafloria/react";
import type { DiagramInstance } from "@grafloria/react";
import { buildNode, toNodeSpec, toEdgeSpec } from "@grafloria/renderer";
import type { NodeSpec, EdgeSpec } from "@grafloria/renderer";
import { SetNodeDataCommand } from "@grafloria/engine";
import type { DiagramModel } from "@grafloria/engine";
import { OrganizationCard, OrganizationPresentation } from "./OrganizationCard";
import { ObjectCard } from "./ObjectCard";
import { readFile, makeFile } from "./persistence";
import {
  newOrganization,
  newSeat,
  removeSeat,
  isBlocked,
  runtimes,
  runtimeMembers,
  permanentLead,
} from "../data/organization";
import type {
  OrganizationData,
  OrganizationNode,
  Relationship,
  Sample,
  Agent,
  SeatFunction,
} from "../data/organization";

export interface OrganizationSeed {
  sample?: Sample;
  model?: DiagramModel;
  camera?: { x: number; y: number; zoom: number };
}
export function restoreOrganization(text: string) {
  const { file, model } = readFile(text);
  return { seed: { model, camera: file.camera }, name: file.name };
}
const nodeTypes = { "org-card": OrganizationCard, "lab-card": ObjectCard };
const orgNodes = (model?: DiagramModel) =>
  model?.getNodes().filter((n) => n.type === "org-card") ?? [];

function size(data: OrganizationData, compact: boolean, zoom = 0.4) {
  if (data.kind === "owner" || data.kind === "leadership")
    return {
      width: 900,
      height: compact ? Math.min(400, Math.max(180, 80 / zoom)) : 240,
    };
  const rows =
    data.kind === "squad"
      ? Math.max(
          2,
          ...["Implementation", "QA", "Review"].map(
            (fn) => data.seats.filter((s) => s.function === fn).length,
          ),
        )
      : Math.ceil(data.seats.length / 3);
  return {
    width: 900,
    height: compact
      ? Math.min(640, Math.max(350, 140 / zoom))
      : Math.max(620, 380 + rows * 120),
  };
}
function nodeSpec(node: OrganizationNode): NodeSpec {
  return {
    id: node.id,
    type: "org-card",
    custom: true,
    position: { x: node.x, y: node.y },
    size: size(node.data, true),
    data: node.data,
    ports: [
      { side: "top", type: "input" },
      { side: "bottom", type: "output" },
    ],
  };
}
function relationshipSpec(r: Relationship): EdgeSpec {
  return {
    ...r,
    sourceHandle: "bottom",
    targetHandle: "top",
    type: "orthogonal",
    router: "orthogonal",
    label: r.kind,
    data: { relationship: r.kind },
    style: {
      stroke:
        r.kind === "guidance"
          ? "#a99bc5"
          : r.kind === "service requests"
            ? "#90b5c8"
            : "#5b9696",
      strokeWidth: 2,
      strokeDasharray:
        r.kind === "orders"
          ? undefined
          : r.kind === "guidance"
            ? "2 9"
            : "12 8",
    },
  };
}

export function OrganizationCanvas({
  seed,
  session,
}: {
  seed: OrganizationSeed;
  session: ReturnType<typeof useOrganizationCanvas>;
}) {
  const [nodes] = useState(() =>
    seed.model
      ? seed.model.getNodes().map((n) => ({
          ...toNodeSpec(n),
          ports: n
            .getPorts()
            .map((p) => ({ id: p.id, side: p.side, type: p.type })),
        }))
      : (seed.sample?.nodes.map(nodeSpec) ?? []),
  );
  const [edges] = useState(() =>
    seed.model
      ? seed.model.getLinks().map(toEdgeSpec)
      : (seed.sample?.relationships.map(relationshipSpec) ?? []),
  );
  return (
    <OrganizationPresentation.Provider
      value={{
        zoom: session.zoom,
        live: session.live,
        select: session.select,
        focus: session.focus,
        add: session.addRuntime,
      }}
    >
      <GrafloriaFlow
        defaultNodes={nodes}
        defaultEdges={edges}
        defaultGroups={seed.model?.getGroups()}
        nodeTypes={nodeTypes}
        colorMode="dark"
        minZoom={0.15}
        maxZoom={2}
        interaction={{
          mode: "direct",
          portVisibility: "always",
          enableHelperLines: true,
        }}
        plugins={{
          minimap: { width: 160, height: 105 },
          background: { variant: "dots", gap: 40, color: "#354653", size: 1 },
        }}
        onInit={(api) => {
          session.init(api);
          requestAnimationFrame(() => {
            if (!api.container.isConnected) return;
            if (seed.camera) {
              api.viewport.setZoom(seed.camera.zoom);
              api.viewport.setViewport({
                ...api.viewport.getViewport(),
                x: seed.camera.x,
                y: seed.camera.y,
              });
            } else {
              api.viewport.setZoom(0.4);
              api.fitView(55);
            }
          });
        }}
      />
    </OrganizationPresentation.Provider>
  );
}

export function useOrganizationCanvas(
  onDirty: () => void,
  report: (message: string, error?: boolean) => void,
) {
  const [api, init] = useState<DiagramInstance | null>(null);
  const [, bump] = useState(0);
  const [selectedId, setSelectedId] = useState("");
  const [seatId, setSeatId] = useState("");
  const [runtimeUid, setRuntimeUid] = useState("");
  const [live, setLive] = useState(false);
  const [zoom, setZoom] = useState(0.4);
  const focusedCard = useRef("");
  const refresh = useCallback(() => bump((n) => n + 1), []);
  const frameFocusedCard = useCallback(() => {
    if (!api?.container.isConnected || !focusedCard.current) return;
    const node = api.getModel().getNode(focusedCard.current);
    if (!node) return;
    api.viewport.syncCanvasSize(api.container.getBoundingClientRect());
    api.viewport.fitToBounds(
      { ...node.position, width: node.size.width, height: node.size.height },
      45,
      { maxZoom: 1 },
    );
  }, [api]);
  useEffect(() => {
    if (!api) return;
    let frame = 0;
    // The native host observes its size too. Frame after it has applied the new
    // width, including when opening Properties changes the available canvas.
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(frameFocusedCard);
    });
    const release = () => {
      focusedCard.current = "";
    };
    observer.observe(api.container);
    api.container.addEventListener("pointerdown", release);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      api.container.removeEventListener("pointerdown", release);
    };
  }, [api, frameFocusedCard]);
  const resize = useCallback(() => {
    if (!api) return;
    const z = api.viewport.getZoom();
    for (const node of orgNodes(api.getModel())) {
      const next = size(node.data as OrganizationData, z < 0.62, z);
      if (
        Math.abs(node.size.width - next.width) > 0.5 ||
        Math.abs(node.size.height - next.height) > 0.5
      )
        node.setSize(next.width, next.height);
    }
    api.render();
  }, [api]);
  useEffect(() => {
    if (!api) return;
    const changed = () => {
      resize();
      onDirty();
      refresh();
    };
    const offs = [
      api.on("selection:change", ({ nodes }) => {
        if (nodes[0]) {
          setSelectedId(nodes[0].id);
          setSeatId("");
          setRuntimeUid("");
        }
        refresh();
      }),
      api.viewport.onChange(() => {
        setZoom(api.viewport.getZoom());
        resize();
        refresh();
      }),
    ];
    for (const event of [
      "command:executed",
      "command:undone",
      "command:redone",
      "command:merged",
    ])
      offs.push(api.getEngine().eventBus.on(event, changed));
    resize();
    setZoom(api.viewport.getZoom());
    refresh();
    return () => offs.forEach((off) => off());
  }, [api, onDirty, refresh, resize]);
  const act = async (fn: () => unknown) => {
    try {
      await fn();
      resize();
      refresh();
    } catch (e) {
      report(
        e instanceof Error ? e.message : "This edit could not be completed.",
        true,
      );
    }
  };
  const mutate = async (
    nodeId: string,
    fn: (data: OrganizationData) => OrganizationData,
  ) => {
    const node = api?.getModel().getNode(nodeId);
    if (!node) return;
    const next = fn(node.data as OrganizationData);
    await api!
      .getEngine()
      .commandManager.execute(new SetNodeDataCommand(nodeId, { ...next }));
    api!.render();
  };
  const select = (nodeId: string, s = "", r = "") => {
    focusedCard.current = "";
    const n = api?.getModel().getNode(nodeId);
    if (n) api!.getModel().selectNode(n);
    setSelectedId(nodeId);
    setSeatId(s);
    setRuntimeUid(r);
    refresh();
    api?.render();
  };
  const focus = (id: string) => {
    if (!api) return;
    const n = api.getModel().getNode(id);
    if (!n) return;
    api.viewport.setZoom(1);
    resize();
    select(id);
    focusedCard.current = id;
    // Let the contextual panel resize the host before framing this card.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        frameFocusedCard();
      }),
    );
  };
  const values = orgNodes(api?.getModel()).map((n) => ({
    id: n.id,
    data: n.data as OrganizationData,
  }));
  const selected = values.find((n) => n.id === selectedId);
  const selectedSeat = selected?.data.seats.find((s) => s.uid === seatId);
  const selectedRuntime = selectedSeat
    ? (runtimeMembers(selectedSeat).find((r) => r.uid === runtimeUid) ??
      selectedSeat.runtime)
    : undefined;
  const patch = (fn: (data: OrganizationData) => OrganizationData) =>
    act(() => mutate(selectedId, fn));
  const addRuntime = (id: string, fn: SeatFunction, agent: Agent) => {
    void act(async () => {
      let newId = "";
      await mutate(id, (data) => {
        const first = data.seats.find(
          (s) => s.function === fn && !s.runtime && !s.pool,
        );
        const seat = newSeat(fn, agent);
        if (data.kind === "leadership") {
          seat.role = data.name;
          seat.runtime!.name = data.name;
        }
        newId = first?.uid ?? seat.uid;
        return {
          ...data,
          seats: first
            ? data.seats.map((s) =>
                s.uid === first.uid
                  ? { ...s, runtime: { ...seat.runtime!, name: s.role } }
                  : s,
              )
            : [...data.seats, seat],
        };
      });
      select(id, newId);
    });
  };
  useEffect(() => {
    if (!api) return;
    const model = api.getModel();
    const structure = model
      .getLinks()
      .filter((l) => !l.id.startsWith("sim-message-"))
      .map(toEdgeSpec);
    const messages =
      (model.getNode("owner")?.data as OrganizationData | undefined)
        ?.messages ?? [];
    api.setEdges([
      ...structure,
      ...(live
        ? messages
            .filter((m) => model.getNode(m.source) && model.getNode(m.target))
            .map((m, i) => ({
              id: `sim-message-${i}`,
              source: m.source,
              target: m.target,
              sourceHandle: "bottom",
              targetHandle: "top",
              type: "bezier" as const,
              label: `${m.age}s · ${m.summary}`,
              data: { simulated: true },
              style: {
                stroke: "#5acfc0",
                strokeWidth: 5,
                strokeDasharray: "12 5",
              },
            }))
        : []),
    ]);
    api.render();
  }, [api, live]);
  const setView = (next: boolean) => setLive(next);
  const needs = values.flatMap((n) => {
    const result: Array<{ id: string; text: string; detail: string }> = [];
    if (isBlocked(n.data))
      result.push({
        id: n.id,
        text: `${n.data.name}: Lead decisions blocked`,
        detail:
          "Contracts, work breakdowns, and acceptance wait. Other work continues.",
      });
    if (n.data.kind === "leadership" && !n.data.seats.length)
      result.push({
        id: n.id,
        text: `${n.data.name}: covered by Owner`,
        detail: "This leadership Role is unfilled.",
      });
    const waiting = runtimes(n.data).filter((r) => r.status === "waiting");
    if (waiting.length)
      result.push({
        id: n.id,
        text: `${n.data.name}: ${waiting.length} waiting for input`,
        detail: waiting
          .map((r) => r.name)
          .slice(0, 3)
          .join(", "),
      });
    return result;
  });
  const messages = values.find((n) => n.id === "owner")?.data.messages ?? [];
  return {
    init: (instance: DiagramInstance | null) => {
      focusedCard.current = "";
      setSelectedId("");
      setSeatId("");
      setRuntimeUid("");
      init(instance);
    },
    values,
    selected,
    selectedSeat,
    selectedRuntime,
    selectedId,
    seatId,
    runtimeUid,
    select,
    focus,
    live,
    setView,
    zoom,
    needs,
    messages,
    patch,
    addRuntime,
    runtimeCount: new Set(
      values.flatMap((n) => runtimes(n.data).map((r) => r.uid)),
    ).size,
    cardCount: api?.getModel().getNodes().length ?? 0,
    canUndo: api?.getEngine().canUndo() ?? false,
    canRedo: api?.getEngine().canRedo() ?? false,
    undo: () => act(() => api?.getEngine().undo()),
    redo: () => act(() => api?.getEngine().redo()),
    overview: () => {
      focusedCard.current = "";
      if (api) {
        api.viewport.setZoom(0.4);
        resize();
        api.fitView(55);
        resize();
        api.fitView(55);
      }
    },
    zoomBy: (delta: number) => {
      focusedCard.current = "";
      api?.viewport.zoomBy(delta);
    },
    create: (kind: "squad" | "cross-group") =>
      act(async () => {
        if (!api) return;
        const id = crypto.randomUUID();
        const box = api.viewport.getViewBox();
        const node = buildNode(
          nodeSpec({
            id,
            x: box.x + box.width / 2 - 450,
            y: box.y + box.height / 2,
            data: newOrganization(
              kind,
              kind === "squad" ? "New Engineering Squad" : "New shared group",
            ),
          }),
          api.getModel().getNodes().length,
        );
        await api.getEngine().addNode(node);
        focus(id);
      }),
    changeSeat: (
      fn: (
        seat: NonNullable<typeof selectedSeat>,
      ) => NonNullable<typeof selectedSeat>,
    ) =>
      patch((d) => ({
        ...d,
        seats: d.seats.map((s) => (s.uid === seatId ? fn(s) : s)),
      })),
    removeSelectedSeat: () => patch((d) => removeSeat(d, seatId)),
    moveSeat: (targetId: string) =>
      act(async () => {
        if (!api || !selected || !selectedSeat || targetId === selectedId)
          return;
        const next = removeSeat(selected.data, seatId); // Validate before any mutation.
        const cm = api.getEngine().commandManager;
        cm.beginBatch();
        try {
          await mutate(selectedId, () => next);
          await mutate(targetId, (d) => ({
            ...d,
            seats: [...d.seats, { ...selectedSeat, function: "Roster" }],
          }));
        } finally {
          await cm.endBatch();
        }
        select(targetId, seatId);
      }),
    leadScenario: (offline: boolean) =>
      act(async () => {
        const delivery = values.find((n) => n.id === "squad-delivery");
        if (!delivery) return;
        await mutate(delivery.id, (d) => ({
          ...d,
          seats: d.seats.map((s) =>
            s.uid === d.leadSeatId && s.runtime
              ? {
                  ...s,
                  runtime: {
                    ...s.runtime,
                    status: offline ? "offline" : "idle",
                  },
                }
              : s,
          ),
        }));
        focus(delivery.id);
        report(
          offline
            ? "Simulated Delivery Lead outage. Existing independent work continues."
            : "Permanent Lead reconnected. An acting promotion remains until you end it.",
        );
      }),
    nextSnapshot: () =>
      act(async () => {
        if (!api) return;
        const cm = api.getEngine().commandManager;
        cm.beginBatch();
        const next = (r: ReturnType<typeof runtimes>[number]) => ({
          ...r,
          status:
            r.status === "offline"
              ? ("offline" as const)
              : r.status === "idle"
                ? ("working" as const)
                : r.status === "working"
                  ? ("waiting" as const)
                  : ("idle" as const),
        });
        try {
          for (const n of values)
            await mutate(n.id, (d) => ({
              ...d,
              seats: d.seats.map((s) => ({
                ...s,
                runtime: s.runtime ? next(s.runtime) : undefined,
                pool: s.pool
                  ? { ...s.pool, members: s.pool.members.map(next) }
                  : undefined,
              })),
            }));
        } finally {
          await cm.endBatch();
        }
        report(
          "Advanced one simulated activity snapshot. No Runtimes were contacted.",
        );
      }),
    save: (name: string) => {
      if (!api) throw new Error("Canvas is still loading.");
      const v = api.viewport.getViewport();
      const file = makeFile(
        api.getModel(),
        name,
        "bezier",
        { x: v.x, y: v.y, zoom: api.viewport.getZoom() },
        2,
      );
      file.document.links = file.document.links.filter(
        (l) => !l.id.startsWith("sim-message-"),
      );
      return file;
    },
  };
}
