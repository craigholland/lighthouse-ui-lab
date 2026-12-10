import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DiagramModel,
  DiagramEngine,
  DiagramSerializer,
  GroupModel,
} from "@grafloria/engine";
import { buildNode } from "@grafloria/renderer";
import {
  makeSample,
  emptyOrganization,
  runtimes,
  independence,
  coverage,
  newOrganization,
  newSeat,
  markLead,
  removeSeat,
  combineSeats,
  isBlocked,
  notices,
  validateOrganizationData,
} from "../data/organization.ts";
import { makeFile, readFile } from "./persistence.ts";

test("five fixed samples have the agreed counts, unique identities and four providers at scale", () => {
  [2, 3, 7, 9, 100].forEach((count, i) => {
    const sample = makeSample(i + 1);
    const members = sample.nodes.flatMap((n) => runtimes(n.data));
    assert.equal(members.length, count);
    assert.equal(new Set(members.map((r) => r.uid)).size, count);
    sample.nodes.forEach((n) => validateOrganizationData(n.data));
    assert.ok(sample.nodes.length < 500 && sample.relationships.length < 2000);
    if (i === 4) assert.equal(new Set(members.map((r) => r.agent)).size, 4);
  });
});
test("a generalist covers missing specialties, while specialists alone fall back to Lead", () => {
  let d = newOrganization("squad", "Example");
  d.seats.push({ ...newSeat("QA", "Claude"), specialization: "Smoke" });
  assert.match(coverage(d, "QA"), /Lead covers: End-to-end/);
  d.seats.push(newSeat("QA", "Claude"));
  assert.equal(coverage(d, "QA"), "Generalists cover all remaining scope");
});
test("Pair uses reciprocal peer scrutiny; only one Runtime produces the self-check label", () => {
  const d = makeSample(1).nodes.find((n) => n.data.kind === "squad")!.data;
  assert.equal(independence(d, "QA"), "Peer checking · same Agent");
  const one = { ...d, seats: d.seats.slice(0, 1) };
  assert.equal(independence(one, "QA"), "Self-check · one Runtime");
  const withReviewer = {
    ...one,
    seats: [...one.seats, newSeat("Review", "Claude")],
  };
  assert.equal(
    independence(withReviewer, "QA"),
    "Peer checking · different Agents",
  );
});

test("empty organization retains Owner context and vacant leadership without Runtimes or dangling lines", () => {
  const sample = emptyOrganization();
  assert.equal(sample.nodes.flatMap((n) => runtimes(n.data)).length, 0);
  assert.equal(sample.nodes.filter((n) => n.data.kind === "squad").length, 0);
  assert.equal(sample.nodes.filter((n) => n.data.kind === "owner").length, 1);
  assert.equal(sample.nodes[0].data.messages!.length, 0);
  const ids = new Set(sample.nodes.map((n) => n.id));
  assert.ok(
    sample.relationships.every((r) => ids.has(r.source) && ids.has(r.target)),
  );
});
test("only the three specific invalid edits are refused", () => {
  const d = makeSample(1).nodes.find((n) => n.data.kind === "squad")!.data;
  assert.throws(() => markLead(d, d.seats[1].uid), /one Lead/);
  const pool = combineSeats(
    { ...d, leadSeatId: undefined },
    d.seats.map((s) => s.uid),
  );
  assert.throws(() => markLead(pool, pool.seats[0].uid), /Pool cannot/);
  assert.throws(
    () => removeSeat({ ...d, seats: d.seats.slice(0, 1) }, d.seats[0].uid),
    /at least one/,
  );
  const lastImplementation = {
    ...d,
    leadSeatId: undefined,
    seats: [newSeat("QA", "Claude"), d.seats[0]],
  };
  assert.throws(
    () =>
      combineSeats(
        lastImplementation,
        lastImplementation.seats.map((s) => s.uid),
      ),
    /at least one/,
  );
  const unusual = {
    ...d,
    priority: "urgent" as const,
    priorityBy: "Leadership" as const,
    seats: d.seats.map((s) => ({ ...s, specialization: "Backend" })),
  };
  assert.ok(notices(unusual).some((n) => n.includes("no specialization")));
  assert.ok(notices(unusual).some((n) => n.includes("Only the Owner")));
  validateOrganizationData(unusual); // Notices do not become domain validation failures.
});
test("acting Lead can retain specialization and Pool membership; reconnect does not clear promotion", () => {
  const original = makeSample(5).nodes.find(
    (n) => n.id === "squad-delivery",
  )!.data;
  const d = structuredClone(original);
  d.seats[0].runtime!.status = "offline";
  assert.ok(isBlocked(d));
  const member = d.seats[1].pool!.members[0];
  d.actingRuntimeUid = member.uid;
  assert.equal(isBlocked(d), false);
  assert.equal(d.seats[1].specialization, "Backend");
  assert.ok(d.seats[1].pool!.members.includes(member));
  d.seats[0].runtime!.status = "idle";
  assert.equal(d.actingRuntimeUid, member.uid);
});
test("version 2 round-trips all 100 Runtime records, Pools, messages, promotion and original version 1 documents", () => {
  const model = new DiagramModel("Scale sample");
  const sample = makeSample(5);
  sample.nodes.forEach((n, i) =>
    model.addNode(
      buildNode(
        {
          id: n.id,
          type: "org-card",
          custom: true,
          position: { x: n.x, y: n.y },
          size: { width: 900, height: 360 },
          data: n.data,
        },
        i,
      ),
    ),
  );
  model.getNode("squad-delivery")!.data.actingRuntimeUid = sample.nodes.find(
    (n) => n.id === "squad-delivery",
  )!.data.seats[1].pool!.members[0].uid;
  const file = makeFile(model, "Test", "bezier", { x: 0, y: 0, zoom: 0.3 }, 2);
  const restored = readFile(JSON.stringify(file));
  assert.equal(restored.file.version, 2);
  assert.equal(
    restored.model.getNodes().flatMap((n) => runtimes(n.data as never)).length,
    100,
  );
  assert.equal(restored.model.getNode("owner")!.data.messages.length, 3);
  assert.equal(
    restored.model.getNode("squad-delivery")!.data.actingRuntimeUid,
    model.getNode("squad-delivery")!.data.actingRuntimeUid,
  );
  const old = new DiagramModel();
  assert.equal(
    readFile(
      JSON.stringify(makeFile(old, "v1", "bezier", { x: 0, y: 0, zoom: 1 })),
    ).file.version,
    1,
  );
});
test("malformed nested Runtime data is rejected before model creation", () => {
  const data = makeSample(1).nodes.find((n) => n.data.kind === "squad")!.data;
  data.seats[0].runtime!.status = "invented" as never;
  assert.throws(() => validateOrganizationData(data));
});

test("native nested groups can collapse, serialize and expand in a headless capability probe", async () => {
  const model = new DiagramModel("Native capability probe");
  const parent = new GroupModel({ id: "parent", name: "Parent" });
  const child = new GroupModel({ id: "child", name: "Child" });
  parent.setFrame({ x: 0, y: 0, width: 700, height: 500 });
  child.setFrame({ x: 40, y: 60, width: 500, height: 300 });
  model.addGroup(parent);
  model.addGroup(child);
  parent.addMember(child.id, model);
  const engine = new DiagramEngine();
  engine.setDiagram(model);
  await engine.collapseGroup(parent.id);
  const serializer = new DiagramSerializer();
  const restored = serializer.deserialize(serializer.serialize(model), {
    validate: "strict",
  });
  assert.ok(restored.getGroup("parent")!.isCollapsed);
  assert.equal(restored.getGroup("child")!.parentGroupId, "parent");
  engine.setDiagram(restored);
  await engine.expandGroup("parent");
  assert.equal(restored.getGroup("parent")!.isCollapsed, false);
  assert.equal(restored.getGroups().length, 2);
  engine.destroy();
});
