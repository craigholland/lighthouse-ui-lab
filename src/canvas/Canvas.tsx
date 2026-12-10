import { useEffect, useState } from "react";
import { GrafloriaFlow } from "@grafloria/react";
import type { DiagramInstance } from "@grafloria/react";
import { buildNode, toNodeSpec, toEdgeSpec } from "@grafloria/renderer";
import {
  AddGroupCommand,
  GroupModel,
  SetNodeDataCommand,
  Command,
} from "@grafloria/engine";
import type {
  CommandContext,
  DiagramModel,
  SerializedCommand,
} from "@grafloria/engine";
import { catalog, demoObjects } from "../data/design";
import type { ObjectKind, ObjectData, Routing } from "../data/design";
import { ObjectCard } from "./ObjectCard";
import { bindClickConnection } from "./clickConnection";
import { makeFile, type DesignFile } from "./persistence";

const nodeTypes = { "lab-card": ObjectCard };
const demoNodes = demoObjects.map((o) =>
  spec(o.id, o.data, { x: o.x, y: o.y }),
);
const demoEdges = [
  ["lead", "engineer"],
  ["engineer", "reviewer"],
  ["activity", "decision"],
  ["decision", "approval"],
].map(([source, target], i) => ({
  id: `example-${i}`,
  source,
  target,
  sourceHandle: "right",
  targetHandle: "left",
  type: "bezier" as const,
}));
const demoGroups = [
  {
    id: "team",
    label: "ENGINEERING · VISUAL GROUP",
    children: ["lead", "engineer", "reviewer"],
    bounds: { x: 44, y: 32, width: 912, height: 218 },
    style: {
      fill: "#5acfc007",
      stroke: "#3d696b",
      strokeDasharray: "5 5",
      color: "#8cbdb9",
      fontSize: 11,
      letterSpacing: 1,
    },
  },
];

function spec(
  id: string,
  data: ObjectData,
  position: { x: number; y: number },
) {
  return {
    id,
    type: "lab-card",
    custom: true,
    position,
    size: { width: 240, height: 132 },
    data,
    ports: [
      ...(data.kind === "start"
        ? []
        : [{ side: "left" as const, type: "input" as const }]),
      ...(data.kind === "end"
        ? []
        : [{ side: "right" as const, type: "output" as const }]),
    ],
  };
}

// Group editing joins Grafloria's history; no parallel undo stack or graph model.
class EditGroup extends Command {
  private before: {
    name: string;
    description: string;
    rect: { x: number; y: number; width: number; height: number };
  };
  constructor(
    private group: GroupModel,
    private patch: {
      name?: string;
      description?: string;
      width?: number;
      height?: number;
    },
  ) {
    super("Edit visual group");
    this.before = {
      name: group.name,
      description: group.getMetadata("description") ?? "",
      rect: {
        ...group.position,
        width: group.size!.width,
        height: group.size!.height,
      },
    };
  }
  execute(_context: CommandContext) {
    if (this.patch.name !== undefined) this.group.name = this.patch.name;
    if (this.patch.description !== undefined)
      this.group.setMetadata("description", this.patch.description);
    this.group.setFrame({
      ...this.before.rect,
      width: this.patch.width ?? this.before.rect.width,
      height: this.patch.height ?? this.before.rect.height,
    });
  }
  undo(_context: CommandContext) {
    this.group.name = this.before.name;
    this.group.setMetadata("description", this.before.description);
    this.group.setFrame(this.before.rect);
  }
  serialize(): SerializedCommand {
    return {
      id: this.id,
      name: this.name,
      timestamp: this.timestamp,
      data: { groupId: this.group.id, ...this.patch },
    };
  }
}

export interface CanvasSeed {
  model?: DiagramModel;
  camera?: DesignFile["camera"];
  empty?: boolean;
}
export function Canvas({
  seed,
  onReady,
  onInspect,
}: {
  seed: CanvasSeed;
  onReady: (api: DiagramInstance) => void;
  onInspect: () => void;
}) {
  return (
    <GrafloriaFlow
      defaultNodes={
        seed.model
          ? seed.model
              .getNodes()
              .map((node) => ({
                ...toNodeSpec(node),
                ports: node
                  .getPorts()
                  .map((port) => ({
                    id: port.id,
                    side: port.side,
                    type: port.type,
                  })),
              }))
          : seed.empty
            ? []
            : demoNodes
      }
      defaultEdges={
        seed.model
          ? seed.model.getLinks().map(toEdgeSpec)
          : seed.empty
            ? []
            : demoEdges
      }
      defaultGroups={
        seed.model ? seed.model.getGroups() : seed.empty ? [] : demoGroups
      }
      nodeTypes={nodeTypes}
      colorMode="dark"
      minZoom={0.15}
      maxZoom={2}
      interaction={{
        mode: "direct",
        portVisibility: "always",
        enableGroupDrag: true,
        enableGroupMembershipOnDrop: true,
        enableHelperLines: true,
        enableKeyboardNudge: true,
      }}
      plugins={{
        minimap: { width: 170, height: 110 },
        background: { variant: "dots", gap: 24, color: "#354653", size: 1 },
      }}
      onSelectionChange={({ nodes, edges }) => {
        if (nodes.length || edges.length) onInspect();
      }}
      onInit={(api) => {
        requestAnimationFrame(() => {
          if (!api.container.isConnected) return;
          if (seed.camera) {
            api.viewport.setZoom(seed.camera.zoom);
            api.viewport.setViewport({
              ...api.viewport.getViewport(),
              x: seed.camera.x,
              y: seed.camera.y,
            });
          } else api.fitView(70);
          onReady(api);
        });
      }}
    />
  );
}

export function useCanvas(
  api: DiagramInstance | null,
  changed: () => void,
  routing: Routing,
) {
  const [, render] = useState(0);
  const [connecting, setConnecting] = useState(false);
  const [groupId, setGroupId] = useState("");
  useEffect(() => {
    if (!api) return;
    const refresh = () => render((n) => n + 1);
    const dirty = () => {
      changed();
      refresh();
      api.render();
    };
    const bus = api.getEngine().eventBus;
    const offs = [
      api.on("selection:change", () => {
        setGroupId("");
        refresh();
      }),
      api.viewport.onChange(dirty),
      bindClickConnection(api, setConnecting),
    ];
    offs.push(
      api.on("connect", ({ link }) => {
        link.setPathType(routing);
        link.setRouter(routing === "bezier" ? "straight" : "orthogonal");
        api.render();
      }),
    );
    for (const event of [
      "command:executed",
      "command:undone",
      "command:redone",
      "command:merged",
    ])
      offs.push(bus.on(event, dirty));
    return () => offs.forEach((off) => off());
  }, [api, changed, routing]);
  const model = api?.getModel();
  const engine = api?.getEngine();
  const nodes = model?.getSelectedNodes() ?? [];
  const edges = model?.getLinks().filter((e) => e.state === "selected") ?? [];
  const group = model?.getGroup(groupId);
  const node = group ? undefined : nodes[0];
  const run = async (action: () => Promise<unknown> | void) => {
    await action();
    render((n) => n + 1);
    api?.render();
  };
  return {
    connecting,
    node,
    group,
    nodes,
    edges,
    groups: model?.getGroups() ?? [],
    selectGroup: setGroupId,
    counts: {
      nodes: model?.getNodes().length ?? 0,
      edges: model?.getLinks().length ?? 0,
    },
    zoom: api?.viewport.getZoom() ?? 1,
    canUndo: engine?.canUndo() ?? false,
    canRedo: engine?.canRedo() ?? false,
    hasClipboard: engine?.hasClipboardData() ?? false,
    add: async (kind: ObjectKind, point?: { x: number; y: number }) => {
      if (!api || !engine) return;
      const box = api.viewport.getViewBox();
      const position = point ?? {
        x: box.x + box.width / 2 - 120,
        y: box.y + box.height / 2 - 66,
      };
      if (kind === "group") {
        const g = new GroupModel({ name: "New visual group" });
        g.setFrame({ ...position, width: 400, height: 240 });
        await run(() => engine.commandManager.execute(new AddGroupCommand(g)));
        setGroupId(g.id);
      } else {
        const created = buildNode(
          spec(
            crypto.randomUUID(),
            {
              kind,
              name: `New ${catalog[kind].name.toLowerCase()}`,
              description: "",
              color: catalog[kind].color,
            },
            position,
          ),
          model?.getNodes().length ?? 0,
        );
        await run(() => engine.addNode(created));
        model?.selectNode(created);
        setGroupId("");
        render((n) => n + 1);
        api.render();
      }
    },
    edit: (patch: Partial<ObjectData>) =>
      node &&
      run(() =>
        engine!.commandManager.execute(new SetNodeDataCommand(node.id, patch)),
      ),
    editGroup: (patch: {
      name?: string;
      description?: string;
      width?: number;
      height?: number;
    }) =>
      group &&
      run(() => engine!.commandManager.execute(new EditGroup(group, patch))),
    undo: () => run(() => engine?.undo()),
    redo: () => run(() => engine?.redo()),
    copy: () => run(() => engine?.copy()),
    paste: () => run(() => engine?.paste()),
    duplicate: () =>
      run(async () => {
        await engine?.copy();
        await engine?.paste();
      }),
    remove: () =>
      run(async () => {
        if (!engine) return;
        if (group) {
          await engine.removeGroup(group.id);
          setGroupId("");
          return;
        }
        // The renderer owns selection on models; engine.deleteSelection() reads a separate store.
        const cm = engine.commandManager;
        cm.beginBatch();
        try {
          for (const edge of edges) await engine.removeLink(edge.id);
          for (const n of nodes) await engine.removeNode(n.id);
        } finally {
          await cm.endBatch();
        }
      }),
    membership: (id: string) =>
      run(async () => {
        if (!engine || !model) return;
        for (const n of nodes) {
          for (const g of model.getGroups())
            if (g.members.has(n.id)) await engine.removeFromGroup(g.id, n.id);
          if (id) await engine.addToGroup(id, n.id);
        }
      }),
    groupSelection: () =>
      run(async () => {
        if (!engine || !api || !nodes.length) return;
        const g = await engine.addGroup({ name: "Selected objects" });
        for (const n of nodes) await engine.addToGroup(g.id, n.id);
        setGroupId(g.id);
      }),
    route: (routing: Routing) => {
      // Routing is a design-level visual preference, outside the edit history.
      for (const edge of model?.getLinks() ?? []) {
        edge.setPathType(routing);
        edge.setRouter(routing === "bezier" ? "straight" : "orthogonal");
      }
      api?.render();
      changed();
    },
    save: (name: string, routing: Routing) => {
      if (!api || !model) throw new Error("Canvas is still loading.");
      const v = api.viewport.getViewport();
      return makeFile(model, name, routing, {
        x: v.x,
        y: v.y,
        zoom: api.viewport.getZoom(),
      });
    },
  };
}
