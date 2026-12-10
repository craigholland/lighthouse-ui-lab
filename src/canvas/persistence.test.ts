import { test } from "node:test";
import assert from "node:assert/strict";
import { DiagramModel, GroupModel, LinkModel } from "@grafloria/engine";
import { buildNode } from "@grafloria/renderer";
import { makeFile, readFile } from "./persistence.ts";

function fixture() {
  const model = new DiagramModel("Fixture");
  for (const [i, id] of ["a", "b"].entries())
    model.addNode(
      buildNode(
        {
          id,
          type: "lab-card",
          custom: true,
          position: { x: i * 300, y: 80 },
          size: { width: 240, height: 132 },
          data: {
            kind: "role",
            name: `Role ${id}`,
            description: "Example",
            color: "#5acfc0",
          },
          ports: [
            { side: "left", type: "input" },
            { side: "right", type: "output" },
          ],
        },
        i,
      ),
    );
  const link = new LinkModel("a__right", "b__left");
  model.addLink(link);
  const group = new GroupModel({ id: "g", name: "Team" });
  group.setFrame({ x: -20, y: 20, width: 600, height: 240 });
  model.addGroup(group);
  group.addMember("a", model);
  group.addMember("b", model);
  return makeFile(model, "My design", "orthogonal", {
    x: -80,
    y: 30,
    zoom: 0.8,
  });
}

test("round trip retains object data, IDs, position, ports, connections, group members and camera", () => {
  const file = fixture();
  const restored = readFile(JSON.stringify(file));
  assert.equal(restored.file.name, "My design");
  assert.deepEqual(restored.file.camera, file.camera);
  assert.equal(restored.file.routing, "orthogonal");
  assert.deepEqual(
    restored.model.getNode("a")?.data,
    file.document.nodes[0].data,
  );
  assert.deepEqual(restored.model.getNode("a")?.position, { x: 0, y: 80 });
  assert.equal(restored.model.getNode("a")?.getPorts().length, 2);
  assert.equal(restored.model.getLinks()[0].targetPortId, "b__left");
  assert.deepEqual([...restored.model.getGroup("g")!.members], ["a", "b"]);
  assert.equal(
    restored.model.getGroup("g")?.size?.width,
    file.document.groups[0].size?.width,
  );
});
test("rejects malformed JSON, unsupported formats and future versions", () => {
  for (const text of [
    "{",
    "null",
    "{}",
    JSON.stringify({ ...fixture(), version: 99 }),
  ])
    assert.throws(() => readFile(text));
});
test("rejects invalid camera, object data and group geometry", () => {
  const camera = fixture();
  camera.camera.zoom = -1;
  assert.throws(() => readFile(JSON.stringify(camera)));
  const object = fixture();
  object.document.nodes[0].data.kind = "runtime";
  assert.throws(() => readFile(JSON.stringify(object)));
  const group = fixture();
  group.document.groups[0].size!.width = -1;
  assert.throws(() => readFile(JSON.stringify(group)));
});
test("strict native validation rejects duplicate IDs and dangling connection endpoints", () => {
  const duplicate = fixture();
  duplicate.document.nodes.push(duplicate.document.nodes[0]);
  assert.throws(() => readFile(JSON.stringify(duplicate)));
  const dangling = fixture();
  dangling.document.links[0].targetPortId = "missing";
  assert.throws(() => readFile(JSON.stringify(dangling)));
});
test("rejects oversized input before parsing and collapsed groups outside the supported UI", () => {
  assert.throws(() => readFile(" ".repeat(2_000_001)), /smaller than 2 MB/);
  const collapsed = fixture();
  collapsed.document.groups[0].isCollapsed = true;
  assert.throws(() => readFile(JSON.stringify(collapsed)), /Unsupported group/);
});
