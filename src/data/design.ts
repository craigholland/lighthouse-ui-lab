export const kinds = [
  "role",
  "group",
  "activity",
  "decision",
  "approval",
  "start",
  "end",
] as const;
export type ObjectKind = (typeof kinds)[number];
export type CardKind = Exclude<ObjectKind, "group">;
export type Routing = "bezier" | "orthogonal";

export const catalog: Record<
  ObjectKind,
  { name: string; description: string; color: string }
> = {
  role: {
    name: "Role",
    description: "An organizational participant",
    color: "#5acfc0",
  },
  group: {
    name: "Group",
    description: "A movable visual container",
    color: "#8ba9bb",
  },
  activity: {
    name: "Activity",
    description: "A step worth exploring",
    color: "#86b5df",
  },
  decision: {
    name: "Decision",
    description: "A question or possible branch",
    color: "#dfba76",
  },
  approval: {
    name: "Approval",
    description: "A potential human checkpoint",
    color: "#b3a1d8",
  },
  start: {
    name: "Start",
    description: "An illustrative entry point",
    color: "#83c7a0",
  },
  end: {
    name: "End",
    description: "An illustrative finish point",
    color: "#b1bdc9",
  },
};

export interface ObjectData {
  kind: CardKind;
  name: string;
  description: string;
  color: string;
}

export const demoObjects: Array<{
  id: string;
  x: number;
  y: number;
  data: ObjectData;
}> = [
  {
    id: "lead",
    x: 80,
    y: 90,
    data: {
      kind: "role",
      name: "Lead Engineer",
      description: "Frame the problem. Set a clear direction.",
      color: catalog.role.color,
    },
  },
  {
    id: "engineer",
    x: 380,
    y: 90,
    data: {
      kind: "role",
      name: "Software Engineer",
      description: "Build, explore, and refine the idea.",
      color: catalog.role.color,
    },
  },
  {
    id: "reviewer",
    x: 680,
    y: 90,
    data: {
      kind: "role",
      name: "Code Reviewer",
      description: "Bring an independent perspective.",
      color: catalog.role.color,
    },
  },
  {
    id: "activity",
    x: 80,
    y: 360,
    data: {
      kind: "activity",
      name: "Explore an idea",
      description: "A small, tangible experiment.",
      color: catalog.activity.color,
    },
  },
  {
    id: "decision",
    x: 380,
    y: 360,
    data: {
      kind: "decision",
      name: "Ready to continue?",
      description: "Consider what we have learned.",
      color: catalog.decision.color,
    },
  },
  {
    id: "approval",
    x: 680,
    y: 360,
    data: {
      kind: "approval",
      name: "Owner review",
      description: "Make room for human judgment.",
      color: catalog.approval.color,
    },
  },
];
