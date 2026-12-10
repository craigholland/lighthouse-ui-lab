/** Experimental organization vocabulary. These values confer no real authority. */
export const agents = ["Codex", "Dot", "Claude", "LM Studio"] as const;
export type Agent = (typeof agents)[number];
export const statuses = ["working", "idle", "waiting", "offline"] as const;
export type RuntimeStatus = (typeof statuses)[number];
export const functions = ["Implementation", "QA", "Review"] as const;
export type FunctionName = (typeof functions)[number];
export type SeatFunction = FunctionName | "Roster";
export const specialties: Record<SeatFunction, string[]> = {
  Implementation: ["Backend", "Frontend"],
  QA: ["Smoke", "End-to-end", "User acceptance"],
  Review: ["Security", "Performance", "Architecture"],
  Roster: ["Architecture", "Security", "Platform", "SRE", "Data"],
};
export interface Runtime {
  uid: string;
  name: string;
  agent: Agent;
  status: RuntimeStatus;
}
export interface Pool {
  uid: string;
  name: string;
  members: Runtime[];
  queue: number;
  serves: string[];
}
export interface Seat {
  uid: string;
  role: string;
  function: SeatFunction;
  specialization: string;
  runtime?: Runtime;
  pool?: Pool;
}
export interface OrganizationData {
  kind: "owner" | "leadership" | "squad" | "cross-group";
  name: string;
  domain: string;
  seats: Seat[];
  leadSeatId?: string;
  actingRuntimeUid?: string;
  groupKind?: "service" | "guidance";
  waiting: string[];
  priority: "urgent" | "normal" | "background";
  priorityBy: "Owner" | "Leadership";
  messages?: Array<{
    source: string;
    target: string;
    summary: string;
    age: number;
  }>;
}
export interface OrganizationNode {
  id: string;
  x: number;
  y: number;
  data: OrganizationData;
}
export interface Relationship {
  id: string;
  source: string;
  target: string;
  kind: "orders" | "service requests" | "guidance";
}
export interface Sample {
  id: number;
  name: string;
  description: string;
  nodes: OrganizationNode[];
  relationships: Relationship[];
}
export const runtimeMembers = (seat: Seat): Runtime[] =>
  seat.pool?.members ?? (seat.runtime ? [seat.runtime] : []);
export const runtimes = (data: OrganizationData) =>
  data.seats.flatMap(runtimeMembers);
export const permanentLead = (data: OrganizationData) =>
  data.seats.find((s) => s.uid === data.leadSeatId)?.runtime;
export const actingLead = (data: OrganizationData) =>
  runtimes(data).find((r) => r.uid === data.actingRuntimeUid);
export const effectiveLead = (data: OrganizationData) =>
  actingLead(data) ?? permanentLead(data);
export const isBlocked = (data: OrganizationData) =>
  ["squad", "cross-group"].includes(data.kind) &&
  (!effectiveLead(data) || effectiveLead(data)?.status === "offline");

/** Checking is inferred from available participants, not from a second assignment store. */
export function independence(data: OrganizationData, fn: FunctionName): string {
  const implementation = data.seats
    .filter((s) => s.function === "Implementation")
    .flatMap(runtimeMembers);
  const checkers = data.seats
    .filter((s) => s.function === fn)
    .flatMap(runtimeMembers);
  if (fn === "Implementation" || !checkers.length) {
    const participants = runtimes(data);
    if (!participants.length) return "Unfilled · no Runtime";
    if (participants.length === 1) return "Self-check · one Runtime";
    const peers = implementation.length > 1 ? implementation : participants;
    if (peers.filter((r) => r.status !== "offline").length < 2)
      return "Peer checking unavailable · offline";
    return new Set(peers.map((r) => r.agent)).size > 1
      ? "Peer checking · different Agents"
      : "Peer checking · same Agent";
  }
  const implementationAgents = new Set(implementation.map((r) => r.agent));
  const distinct = checkers.filter((r) => !implementationAgents.has(r.agent));
  if (distinct.length === checkers.length) return "Checking · different Agent";
  if (distinct.length) return "Checking · mixed Agents";
  return "Checking · same Agent";
}

export function coverage(data: OrganizationData, fn: FunctionName): string {
  const seats = data.seats.filter(
    (s) => s.function === fn && runtimeMembers(s).length,
  );
  if (seats.some((s) => !s.specialization))
    return "Generalists cover all remaining scope";
  if (!seats.length) return "Covered by Lead";
  const missing = specialties[fn].filter(
    (x) => !seats.some((s) => s.specialization === x),
  );
  return missing.length
    ? `Lead covers: ${missing.join(", ")}`
    : "Specialist coverage";
}

export function notices(
  data: OrganizationData,
  all: OrganizationData[] = [data],
): string[] {
  const result: string[] = [];
  if (data.kind === "squad") {
    if (!permanentLead(data))
      result.push("The permanent Lead seat is unfilled.");
    if (
      data.seats.find((s) => s.uid === data.leadSeatId)?.function !==
      "Implementation"
    )
      result.push("The Squad Lead should occupy an Implementation seat.");
    if (data.seats.find((s) => s.uid === data.leadSeatId)?.specialization)
      result.push("The permanent Lead should have no specialization.");
    for (const fn of ["QA", "Review"] as const) {
      const members = data.seats
        .filter((s) => s.function === fn)
        .flatMap(runtimeMembers);
      const implAgents = new Set(
        data.seats
          .filter((s) => s.function === "Implementation")
          .flatMap(runtimeMembers)
          .map((r) => r.agent),
      );
      if (members.some((r) => implAgents.has(r.agent)))
        result.push(`${fn}: using a different Agent is suggested.`);
    }
  }
  if (data.kind === "cross-group" && !permanentLead(data))
    result.push("A cross-squad group should have one Lead.");
  if (data.actingRuntimeUid)
    result.push(
      "Acting Lead remains assigned until the Owner ends the promotion.",
    );
  for (const seat of data.seats) {
    if (!runtimeMembers(seat).length) result.push(`${seat.role} is unfilled.`);
    if (seat.pool && new Set(seat.pool.members.map((r) => r.agent)).size > 1)
      result.push(`${seat.pool.name}: mixed-Agent Pool; one Agent is usual.`);
    if (seat.pool && seat.pool.serves.length > 1 && data.kind === "squad")
      result.push(
        `${seat.pool.name}: a shared Pool belongs in a cross-squad group.`,
      );
  }
  const ids = runtimes(data).map((r) => r.uid);
  for (const id of new Set(ids))
    if (all.flatMap(runtimes).filter((r) => r.uid === id).length > 1)
      result.push("A Runtime occupies more than one seat.");
  if (data.priority === "urgent" && data.priorityBy !== "Owner")
    result.push("Only the Owner should set urgent priority.");
  return [...new Set(result)];
}

/** These are the three deliberately blocking edits. Other departures stay editable. */
export function markLead(
  data: OrganizationData,
  seatId: string,
): OrganizationData {
  const seat = data.seats.find((s) => s.uid === seatId);
  if (!seat) throw new Error("Choose a seat first.");
  if (seat.pool)
    throw new Error("A Pool cannot be Lead; choose an individual Runtime.");
  if (data.kind === "squad" && data.leadSeatId && data.leadSeatId !== seatId)
    throw new Error(
      "A Squad has one Lead; clear the current designation first.",
    );
  return { ...data, leadSeatId: seatId };
}
export function removeSeat(
  data: OrganizationData,
  seatId: string,
): OrganizationData {
  const seat = data.seats.find((s) => s.uid === seatId);
  if (
    data.kind === "squad" &&
    seat?.function === "Implementation" &&
    data.seats.filter((s) => s.function === "Implementation").length === 1
  )
    throw new Error("A Squad must retain at least one Implementation seat.");
  return {
    ...data,
    seats: data.seats.filter((s) => s.uid !== seatId),
    leadSeatId: data.leadSeatId === seatId ? undefined : data.leadSeatId,
  };
}
export function combineSeats(
  data: OrganizationData,
  seatIds: string[],
): OrganizationData {
  const selected = data.seats.filter((s) => seatIds.includes(s.uid));
  if (!selected.length) return data;
  if (selected.some((s) => s.uid === data.leadSeatId))
    throw new Error(
      "A Pool cannot be Lead; clear the Lead designation before pooling that seat.",
    );
  const members = selected.flatMap(runtimeMembers);
  const seat: Seat = {
    ...selected[0],
    runtime: undefined,
    pool: {
      uid: crypto.randomUUID(),
      name: `${selected[0].role.slice(0, 155)} Pool`,
      members,
      queue: 0,
      serves: [],
    },
  };
  const seats = [...data.seats.filter((s) => !seatIds.includes(s.uid)), seat];
  if (
    data.kind === "squad" &&
    !seats.some((s) => s.function === "Implementation")
  )
    throw new Error("A Squad must retain at least one Implementation seat.");
  return { ...data, seats };
}
export function newRuntime(
  agent: Agent,
  role = "Implementation Engineer",
): Runtime {
  return {
    uid: crypto.randomUUID(),
    name: `${role} ${agent}`,
    agent,
    status: "idle",
  };
}
export function newSeat(fn: SeatFunction, agent: Agent): Seat {
  const role =
    fn === "Implementation"
      ? "Implementation Engineer"
      : fn === "Roster"
        ? "Specialist"
        : `${fn} Engineer`;
  return {
    uid: crypto.randomUUID(),
    role,
    function: fn,
    specialization: "",
    runtime: newRuntime(agent, role),
  };
}
export function newOrganization(
  kind: OrganizationData["kind"],
  name: string,
): OrganizationData {
  const first = {
    uid: crypto.randomUUID(),
    role: "Lead Engineer",
    function: "Implementation" as const,
    specialization: "",
  };
  return {
    kind,
    name,
    domain: "",
    seats: kind === "squad" ? [first] : [],
    leadSeatId: kind === "squad" ? first.uid : undefined,
    waiting: [
      "New contracts",
      "New breakdowns of work",
      "Acceptance of finished work",
    ],
    priority: "normal",
    priorityBy: "Owner",
  };
}

/** An empty project retains its Owner and vacant leadership, with no Squads. */
export function emptyOrganization(): Sample {
  const sample = makeSample(1);
  sample.id = 0;
  sample.name = "Empty organization";
  sample.nodes = sample.nodes.filter((n) => n.data.kind !== "squad");
  sample.nodes[0].data.messages = [];
  const ids = new Set(sample.nodes.map((n) => n.id));
  sample.relationships = sample.relationships.filter(
    (r) => ids.has(r.source) && ids.has(r.target),
  );
  return sample;
}

/** Fixed sample data with stable identities. Nothing is scheduled or contacted. */
export function makeSample(number: number): Sample {
  let serial = 0;
  const runtime = (agent: Agent, name: string): Runtime => {
    const n = ++serial;
    return {
      uid: `sample-${number}-runtime-${n}`,
      name,
      agent,
      status: n % 7 === 0 ? "waiting" : n % 3 === 0 ? "working" : "idle",
    };
  };
  let seatNo = 0;
  const seat = (
    fn: SeatFunction,
    role: string,
    agent: Agent,
    specialization = "",
    count = 1,
  ): Seat => {
    const uid = `sample-${number}-seat-${++seatNo}`;
    const base = { uid, function: fn, role, specialization };
    if (count === 1) return { ...base, runtime: runtime(agent, role) };
    return {
      ...base,
      pool: {
        uid: `${uid}-pool`,
        name: `${role} Pool`,
        members: Array.from({ length: count }, (_, i) =>
          runtime(agent, `${role} ${i + 1}`),
        ),
        queue: count + 2,
        serves: [],
      },
    };
  };
  const nodes: OrganizationNode[] = [
    {
      id: "owner",
      x: 1050,
      y: 0,
      data: {
        ...newOrganization("owner", "Owner"),
        domain: "Direction · final authority · escalations",
        seats: [],
      },
    },
  ];
  const relationships: Relationship[] = [];
  const addLine = (
    source: string,
    target: string,
    kind: Relationship["kind"],
  ) =>
    relationships.push({
      id: `${source}-${target}-${kind}`,
      source,
      target,
      kind,
    });
  const leaderNames =
    number === 3
      ? ["Chief product owner", "Architect + Coordinator"]
      : ["Chief product owner", "Chief architect", "Coordinator"];
  leaderNames.forEach((name, i) => {
    const filled = number >= 4 || (number === 3 && i === 1);
    const agent: Agent =
      number === 3
        ? "Claude"
        : i === 0
          ? "Claude"
          : i === 1
            ? "Codex"
            : "Claude";
    const id = `leadership-${i}`;
    nodes.push({
      id,
      x: i * 1050,
      y: 340,
      data: {
        ...newOrganization("leadership", name),
        domain:
          name === "Architect + Coordinator"
            ? "Architecture and coordination in one combined Role"
            : "Project-wide leadership",
        seats: filled ? [seat("Roster", name, agent)] : [],
      },
    });
    addLine("owner", id, "orders");
  });
  const squadNames =
    number <= 2
      ? ["Product"]
      : number < 5
        ? ["Orders", "Delivery"]
        : ["Storefront", "Billing", "Orders", "Delivery", "Support"];
  squadNames.forEach((name, index) => {
    const id = `squad-${name.toLowerCase()}`;
    const lead = seat("Implementation", `${name} Lead`, "Codex");
    let seats: Seat[] = [lead];
    if (number < 5) {
      seats.push(
        seat("Implementation", `${name} Implementation Engineer`, "Codex"),
      );
      if (number > 1) seats.push(seat("Review", `${name} Reviewer`, "Claude"));
    } else if (name === "Billing") {
      seats.push(
        seat("Implementation", "Implementation Engineer", "Codex", "", 8),
      );
      for (const concern of specialties.Review)
        seats.push(seat("Review", `${concern} Reviewer`, "Claude", concern, 3));
    } else if (name === "Support") {
      seats.push(
        seat("Implementation", "Implementation Engineer", "Dot", "", 5),
        seat("QA", "QA Engineer", "Claude", "", 3),
        seat("Review", "Reviewer", "LM Studio", "", 3),
      );
    } else {
      const isDelivery = name === "Delivery";
      seats.push(
        seat(
          "Implementation",
          "Backend Engineer",
          "Codex",
          "Backend",
          isDelivery ? 3 : 4,
        ),
        seat(
          "Implementation",
          "Frontend Engineer",
          "Dot",
          "Frontend",
          isDelivery ? 3 : 4,
        ),
      );
      for (const stage of isDelivery
        ? specialties.QA.slice(0, 2)
        : specialties.QA)
        seats.push(seat("QA", `${stage} QA`, "Claude", stage, 2));
      seats.push(
        seat(
          "Review",
          "Code Reviewer",
          name === "Orders" ? "Codex" : "LM Studio",
          "",
          isDelivery ? 5 : 4,
        ),
      );
    }
    nodes.push({
      id,
      x:
        squadNames.length === 1
          ? 1050
          : squadNames.length === 2
            ? 525 + index * 1050
            : (index % 3) * 1050 + (index > 2 ? 525 : 0),
      y: 760 + Math.floor(index / 3) * 800,
      data: {
        ...newOrganization("squad", `${name} Squad`),
        domain:
          name === "Product"
            ? "Whole meal-kit subscription product"
            : `${name} for the meal-kit subscription business`,
        seats,
        leadSeatId: lead.uid,
      },
    });
    addLine(`leadership-${number === 3 ? 1 : 2}`, id, "orders");
  });
  if (number === 5) {
    const groupNames = [
      "Architecture and Security",
      "Platform and SRE",
      "Data",
    ];
    groupNames.forEach((name, i) => {
      const id = `cross-${i}`;
      const lead = seat(
        "Roster",
        `${name} Lead`,
        i === 0 ? "Claude" : i === 1 ? "Dot" : "LM Studio",
      );
      const seats = [lead];
      if (i === 0) {
        seats.push(
          seat("Roster", "Architect", "Codex", "Architecture"),
          seat("Roster", "Architect", "Codex", "Architecture"),
          seat("Roster", "Security Reviewer", "LM Studio", "Security", 4),
        );
        seats[3].pool!.serves = squadNames;
      } else if (i === 1)
        seats.push(
          seat("Roster", "Platform / SRE Engineer", "Dot", "Platform", 3),
        );
      else seats.push(seat("Roster", "Data Engineer", "Claude", "Data"));
      nodes.push({
        id,
        x: i * 1050,
        y: 2360,
        data: {
          ...newOrganization("cross-group", name),
          domain:
            i === 0
              ? "Standards and independent guidance for every Squad"
              : "Shared engineering service on request",
          groupKind: i === 0 ? "guidance" : "service",
          seats,
          leadSeatId: lead.uid,
        },
      });
      for (const squadName of squadNames)
        if (i === 0)
          addLine(id, `squad-${squadName.toLowerCase()}`, "guidance");
        else
          addLine(`squad-${squadName.toLowerCase()}`, id, "service requests");
    });
  }
  const names = [
    "Pair",
    "Squad",
    "Two Squads",
    "Smallest Enterprise",
    "Meal-kit company",
  ];
  const squadIds = nodes
    .filter((n) => n.data.kind === "squad")
    .map((n) => n.id);
  nodes[0].data.messages = [
    {
      source: `leadership-${number === 3 ? 1 : 2}`,
      target: squadIds[0],
      summary: "Clarify subscription change",
      age: 12,
    },
    ...(squadIds.length > 1
      ? [
          {
            source: squadIds[0],
            target: squadIds[1],
            summary: "Contract feedback",
            age: 38,
          },
        ]
      : []),
    ...(number === 5
      ? [
          {
            source: "cross-0",
            target: "squad-billing",
            summary: "Security review ready",
            age: 54,
          },
        ]
      : []),
  ];
  return {
    id: number,
    name: names[number - 1],
    description: [
      "Two collaborators; reciprocal peer checking",
      "A dedicated independent Reviewer",
      "Two domains; combined Architect and Coordinator",
      "Explicit leadership across two Squads",
      "100 simulated Runtimes across five Squads and three shared groups",
    ][number - 1],
    nodes,
    relationships,
  };
}

/** Structural import checks only. Experimental rule departures remain notices. */
export function validateOrganizationData(
  value: unknown,
): asserts value is OrganizationData {
  const fail = () => {
    throw new Error("Invalid organization, seat, Pool, or Runtime data.");
  };
  const text = (v: unknown, limit = 160) =>
    typeof v === "string" && v.length <= limit;
  if (!value || typeof value !== "object") return fail();
  const d = value as OrganizationData;
  if (
    !["owner", "leadership", "squad", "cross-group"].includes(d.kind) ||
    !text(d.name) ||
    !text(d.domain, 2000) ||
    !Array.isArray(d.seats) ||
    d.seats.length > 500 ||
    !Array.isArray(d.waiting) ||
    d.waiting.some((v) => !text(v, 500)) ||
    !["urgent", "normal", "background"].includes(d.priority) ||
    !["Owner", "Leadership"].includes(d.priorityBy)
  )
    return fail();
  const runtime = (r: Runtime) => {
    if (
      !r ||
      !text(r.uid) ||
      !text(r.name) ||
      !agents.includes(r.agent) ||
      !statuses.includes(r.status)
    )
      fail();
  };
  if (d.leadSeatId !== undefined && !text(d.leadSeatId)) fail();
  if (d.actingRuntimeUid !== undefined && !text(d.actingRuntimeUid)) fail();
  if (
    d.groupKind !== undefined &&
    !["service", "guidance"].includes(d.groupKind)
  )
    fail();
  for (const s of d.seats) {
    if (
      !s ||
      !text(s.uid) ||
      !text(s.role) ||
      ![...functions, "Roster"].includes(s.function) ||
      !text(s.specialization, 80) ||
      (s.runtime && s.pool)
    )
      return fail();
    if (s.runtime) runtime(s.runtime);
    if (s.pool) {
      const p = s.pool;
      if (
        !text(p.uid) ||
        !text(p.name) ||
        !Array.isArray(p.members) ||
        p.members.length > 1000 ||
        !Number.isInteger(p.queue) ||
        p.queue < 0 ||
        !Array.isArray(p.serves) ||
        p.serves.some((v) => !text(v))
      )
        return fail();
      p.members.forEach(runtime);
    }
  }
  if (
    d.messages !== undefined &&
    (!Array.isArray(d.messages) ||
      d.messages.length > 100 ||
      d.messages.some(
        (m) =>
          !m ||
          !text(m.source) ||
          !text(m.target) ||
          !text(m.summary, 500) ||
          !Number.isFinite(m.age) ||
          m.age < 0,
      ))
  )
    fail();
}
