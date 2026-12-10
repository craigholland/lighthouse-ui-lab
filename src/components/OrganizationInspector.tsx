import { useEffect, useState } from "react";
import { Crown, Layers2, Trash2, UserPlus } from "lucide-react";
import type { useOrganizationCanvas } from "../canvas/OrganizationCanvas";
import {
  agents,
  statuses,
  functions,
  specialties,
  markLead,
  combineSeats,
  removeSeat,
  newRuntime,
  runtimeMembers,
  notices,
  permanentLead,
  coverage,
  independence,
} from "../data/organization";
import type { Agent, Seat, SeatFunction } from "../data/organization";

export function OrganizationInspector({
  canvas,
}: {
  canvas: ReturnType<typeof useOrganizationCanvas>;
}) {
  const [combine, setCombine] = useState<string[]>([]);
  const [memberAgent, setMemberAgent] = useState<Agent>("Claude");
  useEffect(() => setCombine([]), [canvas.selectedId]);
  const current = canvas.selected;
  const seat = canvas.selectedSeat;
  const runtime = canvas.selectedRuntime;
  if (!current)
    return (
      <div className="inspector-empty">
        <Crown size={26} />
        <h3>Select a group or seat</h3>
        <p>Explore its coverage, membership, and simulated responsibilities.</p>
      </div>
    );
  const d = current.data;
  const editSeat = (patch: Partial<Seat>) =>
    canvas.changeSeat((s) => ({ ...s, ...patch }));
  const editRuntime = (patch: Partial<NonNullable<typeof runtime>>) =>
    canvas.changeSeat((s) => ({
      ...s,
      runtime: s.runtime ? { ...s.runtime, ...patch } : undefined,
      pool: s.pool
        ? {
            ...s.pool,
            members: s.pool.members.map((r) =>
              r.uid === runtime?.uid ? { ...r, ...patch } : r,
            ),
          }
        : undefined,
    }));
  const warnings = notices(
    d,
    canvas.values.map((n) => n.data),
  );
  const candidates = d.seats
    .filter((s) => s.function === "Implementation")
    .flatMap(runtimeMembers)
    .filter((r) => r.uid !== permanentLead(d)?.uid);
  return (
    <div className="property-content org-inspector">
      <span className="inspector-type">
        {d.kind.replace("-", " ").toUpperCase()} · SIMULATED
      </span>
      <label>
        Name
        <input
          aria-label="Organization name"
          maxLength={160}
          value={d.name}
          onChange={(e) =>
            void canvas.patch((v) => ({ ...v, name: e.target.value }))
          }
        />
      </label>
      <label>
        Domain / responsibilities
        <textarea
          aria-label="Organization domain"
          rows={2}
          maxLength={2000}
          value={d.domain}
          onChange={(e) =>
            void canvas.patch((v) => ({ ...v, domain: e.target.value }))
          }
        />
      </label>
      {d.kind === "cross-group" && (
        <label>
          Group purpose
          <select
            aria-label="Shared group purpose"
            value={d.groupKind ?? "service"}
            onChange={(e) =>
              void canvas.patch((v) => ({
                ...v,
                groupKind: e.target.value as "service" | "guidance",
              }))
            }
          >
            <option value="service">Service · work on request</option>
            <option value="guidance">Guidance · standards and review</option>
          </select>
        </label>
      )}
      {d.kind === "leadership" && (
        <div className="inspector-block">
          <strong>
            {d.seats.length ? "Leadership Role filled" : "Covered by Owner"}
          </strong>
          {d.seats.length ? (
            <button
              onClick={() => void canvas.patch((v) => ({ ...v, seats: [] }))}
            >
              Vacate leadership Role
            </button>
          ) : (
            <button
              onClick={() =>
                canvas.addRuntime(current.id, "Roster", memberAgent)
              }
            >
              <UserPlus size={14} />
              Fill leadership Role
            </button>
          )}
          <label>
            Agent for new Runtime
            <select
              aria-label="Leadership Agent"
              value={memberAgent}
              onChange={(e) => setMemberAgent(e.target.value as Agent)}
            >
              {agents.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      {d.kind === "squad" && (
        <div className="inspector-block">
          <strong>Lead availability</strong>
          <p>Permanent: {permanentLead(d)?.name ?? "Unfilled"}</p>
          <label>
            Acting Lead · Owner designation
            <select
              aria-label="Acting Lead"
              value={d.actingRuntimeUid ?? ""}
              onChange={(e) =>
                void canvas.patch((v) => ({
                  ...v,
                  actingRuntimeUid: e.target.value || undefined,
                }))
              }
            >
              <option value="">No acting Lead</option>
              {candidates.map((r) => (
                <option value={r.uid} key={r.uid}>
                  {r.name} · {r.agent} · {r.status}
                </option>
              ))}
            </select>
          </label>
          {d.actingRuntimeUid && (
            <button
              onClick={() =>
                void canvas.patch((v) => ({
                  ...v,
                  actingRuntimeUid: undefined,
                }))
              }
            >
              End acting promotion
            </button>
          )}
          <p className="field-note">
            Specialization and Pool membership remain. An acting Lead cannot
            accept its own work. Reconnection does not end this designation.
          </p>
          {d.waiting.length > 0 && (
            <details>
              <summary>What waits for the Lead</summary>
              <ul>
                {d.waiting.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <p>Other work continues.</p>
            </details>
          )}
        </div>
      )}
      {d.seats.length > 0 && (
        <label>
          Inspect a seat
          <select
            aria-label="Inspect seat"
            value={canvas.seatId}
            onChange={(e) => canvas.select(current.id, e.target.value)}
          >
            <option value="">Choose a seat…</option>
            {d.seats.map((s) => (
              <option key={s.uid} value={s.uid}>
                {s.role}
                {s.uid === d.leadSeatId ? " · Lead" : ""}
                {s.pool ? ` · Pool (${s.pool.members.length})` : ""}
              </option>
            ))}
          </select>
        </label>
      )}
      {seat && (
        <section className="inspector-block seat-editor">
          <div className="inspector-section-title">
            <Layers2 size={15} />
            <strong>Seat properties</strong>
          </div>
          <label>
            Role name
            <input
              aria-label="Seat role name"
              maxLength={160}
              value={seat.role}
              onChange={(e) => void editSeat({ role: e.target.value })}
            />
          </label>
          {d.kind === "squad" && (
            <label>
              Function
              <select
                aria-label="Seat function"
                value={seat.function}
                onChange={(e) => {
                  const fn = e.target.value as SeatFunction;
                  void canvas.patch((v) => {
                    if (
                      seat.function === "Implementation" &&
                      fn !== "Implementation"
                    )
                      removeSeat(v, seat.uid);
                    return {
                      ...v,
                      seats: v.seats.map((s) =>
                        s.uid === seat.uid ? { ...s, function: fn } : s,
                      ),
                    };
                  });
                }}
              >
                {functions.map((fn) => (
                  <option key={fn}>{fn}</option>
                ))}
              </select>
            </label>
          )}
          <label>
            Specialization
            <select
              aria-label="Seat specialization"
              value={seat.specialization}
              onChange={(e) =>
                void editSeat({ specialization: e.target.value })
              }
            >
              <option value="">Generalist · remaining scope</option>
              {[
                ...new Set([
                  ...specialties[seat.function],
                  ...(seat.specialization ? [seat.specialization] : []),
                ]),
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          {seat.pool && (
            <>
              <label>
                Pool name
                <input
                  aria-label="Pool name"
                  maxLength={160}
                  value={seat.pool.name}
                  onChange={(e) =>
                    void canvas.changeSeat((s) => ({
                      ...s,
                      pool: { ...s.pool!, name: e.target.value },
                    }))
                  }
                />
              </label>
              <label>
                Simulated queue length
                <input
                  aria-label="Pool queue length"
                  type="number"
                  min={0}
                  max={9999}
                  value={seat.pool.queue}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    if (Number.isInteger(n) && n >= 0)
                      void canvas.changeSeat((s) => ({
                        ...s,
                        pool: { ...s.pool!, queue: n },
                      }));
                  }}
                />
              </label>
              <label>
                Pool member
                <select
                  aria-label="Inspect Pool member"
                  value={runtime?.uid ?? ""}
                  onChange={(e) =>
                    canvas.select(current.id, seat.uid, e.target.value)
                  }
                >
                  <option value="">Select a member…</option>
                  {seat.pool.members.map((r) => (
                    <option key={r.uid} value={r.uid}>
                      {r.name} · {r.agent}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Serves these Squads
                <input
                  aria-label="Pool served Squads"
                  maxLength={160}
                  value={seat.pool.serves.join(", ")}
                  onChange={(e) =>
                    void canvas.changeSeat((s) => ({
                      ...s,
                      pool: {
                        ...s.pool!,
                        serves: e.target.value
                          .split(",")
                          .map((x) => x.trim())
                          .filter(Boolean),
                      },
                    }))
                  }
                  placeholder="Orders, Delivery"
                />
              </label>
            </>
          )}
          {runtime && (
            <>
              <label>
                Runtime name
                <input
                  aria-label="Runtime name"
                  value={runtime.name}
                  maxLength={160}
                  onChange={(e) => void editRuntime({ name: e.target.value })}
                />
              </label>
              <label>
                Agent
                <select
                  aria-label="Runtime Agent"
                  value={runtime.agent}
                  onChange={(e) =>
                    void editRuntime({ agent: e.target.value as Agent })
                  }
                >
                  {agents.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <label>
                Simulated status
                <select
                  aria-label="Runtime status"
                  value={runtime.status}
                  onChange={(e) =>
                    void editRuntime({
                      status: e.target.value as typeof runtime.status,
                    })
                  }
                >
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <code className="runtime-id">{runtime.uid}</code>
            </>
          )}
          {seat.pool && (
            <div className="pool-member-actions">
              <label>
                New member Agent
                <select
                  aria-label="New Pool member Agent"
                  value={memberAgent}
                  onChange={(e) => setMemberAgent(e.target.value as Agent)}
                >
                  {agents.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <button
                onClick={() =>
                  void canvas.changeSeat((s) => ({
                    ...s,
                    pool: {
                      ...s.pool!,
                      members: [
                        ...s.pool!.members,
                        newRuntime(
                          memberAgent,
                          `Pool member ${s.pool!.members.length + 1}`,
                        ),
                      ],
                    },
                  }))
                }
              >
                Add Pool member
              </button>
              {runtime && (
                <button
                  className="danger"
                  onClick={() =>
                    void canvas.changeSeat((s) => ({
                      ...s,
                      pool: {
                        ...s.pool!,
                        members: s.pool!.members.filter(
                          (r) => r.uid !== runtime.uid,
                        ),
                      },
                    }))
                  }
                >
                  Remove selected member
                </button>
              )}
            </div>
          )}
          {["squad", "cross-group"].includes(d.kind) && (
            <>
              <button
                onClick={() => void canvas.patch((v) => markLead(v, seat.uid))}
              >
                <Crown size={14} />
                Mark this seat as Lead
              </button>
              {seat.uid === d.leadSeatId && (
                <button
                  onClick={() =>
                    void canvas.patch((v) => ({ ...v, leadSeatId: undefined }))
                  }
                >
                  Clear Lead designation
                </button>
              )}
            </>
          )}
          {canvas.values.some(
            (n) => n.data.kind === "cross-group" && n.id !== current.id,
          ) && (
            <label>
              Move seat to shared group
              <select
                aria-label="Move seat to shared group"
                value=""
                onChange={(e) => void canvas.moveSeat(e.target.value)}
              >
                <option value="">Choose destination…</option>
                {canvas.values
                  .filter(
                    (n) => n.data.kind === "cross-group" && n.id !== current.id,
                  )
                  .map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.data.name}
                    </option>
                  ))}
              </select>
            </label>
          )}
          <button
            className="danger"
            onClick={() => void canvas.removeSelectedSeat()}
          >
            <Trash2 size={14} />
            Remove seat
          </button>
        </section>
      )}
      {d.seats.length > 1 && (
        <details className="inspector-block">
          <summary>Combine seats into a Pool</summary>
          <p className="field-note">
            The Pool keeps the first selected seat's function and
            specialization. Lead seats cannot become Pools.
          </p>
          {d.seats.map((s) => (
            <label className="combine-choice" key={s.uid}>
              <input
                aria-label={`Pool candidate ${s.role}`}
                type="checkbox"
                checked={combine.includes(s.uid)}
                onChange={(e) =>
                  setCombine((v) =>
                    e.target.checked
                      ? [...v, s.uid]
                      : v.filter((id) => id !== s.uid),
                  )
                }
              />
              {s.role}
            </label>
          ))}
          <button
            disabled={combine.length < 2}
            onClick={() => void canvas.patch((v) => combineSeats(v, combine))}
          >
            Combine selected seats
          </button>
        </details>
      )}
      {d.kind === "squad" && (
        <details className="inspector-block">
          <summary>Coverage and checking</summary>
          {functions.map((fn) => (
            <p key={fn}>
              <strong>{fn}</strong>
              <br />
              {coverage(d, fn)}
              <br />
              {independence(d, fn)}
            </p>
          ))}
          <p className="field-note">
            A generalist covers specialties without a specialist. Peers can
            scrutinize Lead work through the handoffs they consume.
          </p>
        </details>
      )}
      <details className="inspector-block">
        <summary>Simulated priority</summary>
        <label>
          Priority
          <select
            aria-label="Organization priority"
            value={d.priority}
            onChange={(e) =>
              void canvas.patch((v) => ({
                ...v,
                priority: e.target.value as typeof d.priority,
              }))
            }
          >
            {["urgent", "normal", "background"].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Set by
          <select
            aria-label="Priority set by"
            value={d.priorityBy}
            onChange={(e) =>
              void canvas.patch((v) => ({
                ...v,
                priorityBy: e.target.value as typeof d.priorityBy,
              }))
            }
          >
            <option>Owner</option>
            <option>Leadership</option>
          </select>
        </label>
      </details>
      {warnings.length > 0 && (
        <div className="rule-notices">
          <strong>Notices · edits remain allowed</strong>
          {warnings.map((w) => (
            <p key={w}>△ {w}</p>
          ))}
        </div>
      )}
    </div>
  );
}
