import { DiagramSerializer } from "@grafloria/engine";
import type { DiagramModel, SerializedDiagramData } from "@grafloria/engine";
import { kinds, type Routing } from "../data/design.ts";
import { validateOrganizationData } from "../data/organization.ts";

export const storageKey = "lighthouse-ui-lab:canvas-001";
export interface DesignFile {
  format: "lighthouse-ui-lab";
  version: 1 | 2;
  name: string;
  routing: Routing;
  camera: { x: number; y: number; zoom: number };
  document: SerializedDiagramData;
}

export function makeFile(
  model: DiagramModel,
  name: string,
  routing: Routing,
  camera: DesignFile["camera"],
  version: 1 | 2 = 1,
): DesignFile {
  return {
    format: "lighthouse-ui-lab",
    version,
    name,
    routing,
    camera,
    document: new DiagramSerializer().serialize(model),
  };
}

/** Validate and construct a detached model before the visible design is replaced. */
export function readFile(text: string): {
  file: DesignFile;
  model: DiagramModel;
} {
  if (text.length > 2_000_000)
    throw new Error("Design files must be smaller than 2 MB.");
  const file = JSON.parse(text) as DesignFile;
  if (
    !file ||
    file.format !== "lighthouse-ui-lab" ||
    ![1, 2].includes(file.version)
  )
    throw new Error("Unsupported design format or version.");
  if (
    typeof file.name !== "string" ||
    file.name.length > 160 ||
    !["bezier", "orthogonal"].includes(file.routing)
  )
    throw new Error("Invalid design details.");
  if (
    !file.camera ||
    ![file.camera.x, file.camera.y, file.camera.zoom].every(Number.isFinite) ||
    file.camera.zoom < 0.15 ||
    file.camera.zoom > 2
  )
    throw new Error("Invalid saved viewport.");
  const doc = file.document;
  if (
    !doc ||
    doc.version !== "1.0.0" ||
    !Array.isArray(doc.nodes) ||
    !Array.isArray(doc.links) ||
    !Array.isArray(doc.groups) ||
    doc.nodes.length > 500 ||
    doc.links.length > 2000 ||
    doc.groups.length > 100
  )
    throw new Error("Invalid or oversized canvas document.");
  for (const node of doc.nodes) {
    const data = node.data;
    if (file.version === 2 && node.type === "org-card") {
      validateOrganizationData(data);
      if (
        !node.position ||
        ![node.position.x, node.position.y].every(Number.isFinite) ||
        !node.size ||
        ![node.size.width, node.size.height].every(
          (n) => Number.isFinite(n) && n > 0,
        )
      )
        throw new Error("Invalid organization card geometry.");
      continue;
    }
    if (
      node.type !== "lab-card" ||
      !data ||
      !kinds.includes(data.kind) ||
      data.kind === "group" ||
      typeof data.name !== "string" ||
      data.name.length > 160 ||
      typeof data.description !== "string" ||
      data.description.length > 2000 ||
      typeof data.color !== "string" ||
      !/^#[\da-f]{6}$/i.test(data.color) ||
      !node.position ||
      ![node.position.x, node.position.y].every(Number.isFinite) ||
      !node.size ||
      ![node.size.width, node.size.height].every(
        (n) => Number.isFinite(n) && n > 0,
      )
    )
      throw new Error("Invalid experimental object.");
  }
  for (const group of doc.groups) {
    if (
      typeof group.name !== "string" ||
      group.name.length > 160 ||
      group.isCollapsed
    )
      throw new Error(
        "Unsupported group data. Expand groups before importing.",
      );
    if (
      !group.position ||
      ![group.position.x, group.position.y].every(Number.isFinite) ||
      !group.size ||
      ![group.size.width, group.size.height].every(
        (n) => Number.isFinite(n) && n > 0,
      )
    )
      throw new Error("Invalid group geometry.");
  }
  // Strict native integrity checks reject dangling ports, duplicate IDs, and containment cycles.
  const model = new DiagramSerializer().deserialize(doc, {
    validate: "strict",
  });
  return { file, model };
}
