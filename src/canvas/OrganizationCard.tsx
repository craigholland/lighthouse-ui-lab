import { createContext, useContext } from "react";
import type { NodeProps } from "@grafloria/react";
import {
  Users,
  Crown,
  Layers2,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import {
  functions,
  runtimes,
  runtimeMembers,
  coverage,
  independence,
  notices,
  isBlocked,
  permanentLead,
  actingLead,
} from "../data/organization";
import type {
  OrganizationData,
  Seat,
  Agent,
  SeatFunction,
} from "../data/organization";

export const OrganizationPresentation = createContext({
  zoom: 1,
  live: false,
  select: (_node: string, _seat?: string, _runtime?: string) => {},
  focus: (_id: string) => {},
  add: (_id: string, _fn: SeatFunction, _agent: Agent) => {},
});

export function OrganizationCard({
  id,
  data,
  selected,
}: NodeProps<OrganizationData>) {
  const ui = useContext(OrganizationPresentation);
  const compact =
    ui.zoom < 0.62 && ["squad", "cross-group"].includes(data.kind);
  const blocked = isBlocked(data);
  const acting = actingLead(data);
  const lead = permanentLead(data);
  const warnings = notices(data);
  const members = runtimes(data);
  const pick = (seat?: Seat) => ui.select(id, seat?.uid, seat?.runtime?.uid);
  const drop = (e: React.DragEvent, fn: SeatFunction) => {
    const agent = e.dataTransfer.getData(
      "application/x-lighthouse-runtime",
    ) as Agent;
    if (agent) {
      e.preventDefault();
      e.stopPropagation();
      ui.add(id, fn, agent);
    }
  };
  const row = (seat: Seat) => (
    <button
      className="seat-row"
      key={seat.uid}
      data-seat-id={seat.uid}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => pick(seat)}
    >
      <span className="seat-role">
        <span>
          {seat.pool ? (
            <Layers2 size={16} />
          ) : seat.uid === data.leadSeatId ? (
            <Crown size={16} />
          ) : (
            <Users size={16} />
          )}
        </span>
        <strong>{seat.role}</strong>
        {seat.uid === data.leadSeatId && <b className="seat-badge">LEAD</b>}
        {runtimeMembers(seat).some((r) => r.uid === data.actingRuntimeUid) && (
          <b className="seat-badge acting">ACTING</b>
        )}
      </span>
      {seat.pool ? (
        <>
          <span className="seat-detail">
            {seat.pool.name} · {seat.pool.members.length} Runtimes
          </span>
          <span className="seat-foot">
            <span>
              {[...new Set(seat.pool.members.map((r) => r.agent))].join(
                " / ",
              ) || "Empty Pool"}
            </span>
            <span>{seat.pool.queue} queued</span>
          </span>
          {ui.live && (
            <span className="pool-status-summary">
              {["working", "idle", "waiting", "offline"]
                .map(
                  (status) =>
                    `${seat.pool!.members.filter((r) => r.status === status).length} ${status}`,
                )
                .join(" · ")}
            </span>
          )}
        </>
      ) : (
        <>
          <span className="seat-detail">
            {seat.runtime?.name ?? "Unfilled seat"}
          </span>
          <span className="seat-foot">
            <span>{seat.runtime?.agent ?? "No Runtime"}</span>
            <span className={`runtime-state ${seat.runtime?.status ?? ""}`}>
              ● {seat.runtime?.status ?? "unfilled"}
            </span>
          </span>
        </>
      )}
      <span className="seat-specialty">
        {seat.specialization || "Generalist · remaining scope"}
      </span>
    </button>
  );

  if (data.kind === "owner" || data.kind === "leadership")
    return (
      <article
        data-org-id={id}
        className={`org-card leadership-card ${ui.zoom < 0.62 ? "compact-leadership" : ""} ${selected ? "selected" : ""}`}
        style={
          ui.zoom < 0.62
            ? { fontSize: `${Math.min(90, 14 / ui.zoom)}px` }
            : undefined
        }
        onClick={() => pick()}
      >
        <div className="org-kicker">
          {data.kind === "owner" ? (
            <Crown size={21} />
          ) : (
            <ShieldCheck size={21} />
          )}
          {data.kind === "owner" ? "PROJECT OWNER" : "LEADERSHIP ROLE"}
        </div>
        <h3>{data.name}</h3>
        <p>{data.domain}</p>
        <strong className="leadership-occupant">
          {data.kind === "owner"
            ? "The User · final authority"
            : members[0]
              ? `${members[0].name} · ${members[0].agent}`
              : "Covered by Owner"}
        </strong>
      </article>
    );

  return (
    <article
      data-org-id={id}
      className={`org-card ${compact ? "org-summary" : "org-detail"} ${selected ? "selected" : ""} ${blocked ? "blocked" : ""} ${ui.live ? "live" : ""}`}
      style={
        compact ? { fontSize: `${Math.min(90, 14 / ui.zoom)}px` } : undefined
      }
    >
      <header className="org-card-header" onClick={() => pick()}>
        <div>
          <span className="org-kicker">
            {data.kind === "squad"
              ? "ENGINEERING SQUAD"
              : `${data.groupKind ?? "service"} · CROSS-SQUAD GROUP`}
          </span>
          <h3>{data.name}</h3>
          <p>{data.domain || "Name the domain this group owns"}</p>
        </div>
        <span className={`org-health ${blocked ? "attention" : ""}`}>
          {blocked ? <AlertTriangle /> : <Users />}
          <strong>{members.length}</strong>
          <small>Runtimes</small>
        </span>
      </header>
      {compact ? (
        <>
          <div className="summary-facts">
            <span>{members.length} Runtimes</span>
            <span>
              {data.kind === "squad"
                ? "3 functions"
                : `${data.seats.length} seats`}
            </span>
            <span>{data.seats.filter((s) => s.pool).length} Pools</span>
            <span>
              {data.priority} · {data.priorityBy}
            </span>
          </div>
          <div
            className={`summary-attention ${blocked || warnings.length ? "attention" : ""}`}
          >
            {blocked
              ? "△ Lead decisions blocked"
              : acting
                ? `♛ Acting Lead: ${acting.name}`
                : warnings.length
                  ? `△ ${warnings.length} notice${warnings.length === 1 ? "" : "s"}`
                  : "✓ No Owner escalation"}
          </div>
          <button
            className="show-detail"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => ui.focus(id)}
          >
            Explore group <ChevronRight />
          </button>
        </>
      ) : (
        <>
          <div className={`lead-strip ${blocked ? "attention" : ""}`}>
            {blocked
              ? "△ Lead offline or unfilled · new contracts, breakdowns, and acceptance wait"
              : acting
                ? `♛ Acting Lead: ${acting.name} · Owner ends this promotion`
                : `♛ Lead: ${lead?.name ?? "Unfilled"}`}
            <span>Other work can continue.</span>
          </div>
          {data.kind === "squad" ? (
            <div className="squad-lanes">
              {functions.map((fn) => (
                <section
                  className="squad-lane"
                  key={fn}
                  data-lane={fn}
                  onDragOver={(e) => {
                    if (
                      e.dataTransfer.types.includes(
                        "application/x-lighthouse-runtime",
                      )
                    )
                      e.preventDefault();
                  }}
                  onDrop={(e) => drop(e, fn)}
                >
                  <h4>
                    {fn}
                    <small>
                      {data.seats.filter((s) => s.function === fn).length} seats
                    </small>
                  </h4>
                  <p className="independence">{independence(data, fn)}</p>
                  {data.seats.filter((s) => s.function === fn).map(row)}
                  {!data.seats.some((s) => s.function === fn) && (
                    <div className="empty-lane">
                      Covered by Lead
                      <br />
                      <small>No dedicated {fn} seat</small>
                    </div>
                  )}
                  <p className="coverage-note">{coverage(data, fn)}</p>
                  <button
                    className="lane-add"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => ui.add(id, fn, "Codex")}
                  >
                    + Add Runtime
                  </button>
                </section>
              ))}
            </div>
          ) : (
            <section
              className="cross-roster"
              data-lane="Roster"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => drop(e, "Roster")}
            >
              {data.seats.map(row)}
              <button
                className="lane-add"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => ui.add(id, "Roster", "Codex")}
              >
                + Add Runtime to roster
              </button>
            </section>
          )}
          {warnings.length > 0 && (
            <div className="org-notice">
              △ {warnings[0]}
              {warnings.length > 1 &&
                ` · ${warnings.length - 1} more in Properties`}
            </div>
          )}
        </>
      )}
    </article>
  );
}
