import { useCallback, useEffect, useRef, useState } from "react";
import {
  Telescope,
  Network,
  Activity,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Save,
  Upload,
  Download,
  Undo2,
  Redo2,
  Plus,
  Minus,
  Maximize,
  Users,
  Layers2,
  X,
  AlertTriangle,
  ArrowUpRight,
  Search,
} from "lucide-react";
import {
  OrganizationCanvas,
  useOrganizationCanvas,
  restoreOrganization,
} from "./canvas/OrganizationCanvas";
import type { OrganizationSeed } from "./canvas/OrganizationCanvas";
import {
  makeSample,
  emptyOrganization,
  agents,
  functions,
} from "./data/organization";
import type { Agent, SeatFunction } from "./data/organization";
import { OrganizationInspector } from "./components/OrganizationInspector";
import { RuntimeTile } from "./components/RuntimeTile";
import "./organization.css";

const key = "lighthouse-ui-lab:canvas-002";
function initial() {
  try {
    const text = localStorage.getItem(key);
    if (text)
      return {
        ...restoreOrganization(text),
        notice: "Restored your saved organization.",
        sample: 0,
      };
  } catch {
    return {
      seed: { sample: makeSample(1) },
      name: "Mealbox · Pair",
      notice: "Saved organization unreadable; your saved copy is untouched.",
      sample: 1,
    };
  }
  return {
    seed: { sample: makeSample(1) },
    name: "Mealbox · Pair",
    notice:
      "A simulated organization. Nothing here executes work or sends messages.",
    sample: 1,
  };
}

export default function OrganizationLab({
  onFreeform,
}: {
  onFreeform: () => void;
}) {
  const [start] = useState(initial);
  const [seed, setSeed] = useState<OrganizationSeed>(start.seed);
  const [generation, setGeneration] = useState(0);
  const [name, setName] = useState(start.name);
  const [sample, setSample] = useState(start.sample);
  const [library, setLibrary] = useState(true);
  const [properties, setProperties] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState(start.notice);
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(true);
  const [targetFunction, setTargetFunction] =
    useState<SeatFunction>("Implementation");
  const fileInput = useRef<HTMLInputElement>(null);
  const [pendingReplace, setPendingReplace] = useState<(() => void) | null>(
    null,
  );
  const dirty = useCallback(() => {
    setSaved(false);
    setError(false);
    setNotice("Unsaved organization edits.");
  }, []);
  const report = useCallback((message: string, failed = false) => {
    setNotice(message);
    setError(failed);
  }, []);
  const canvas = useOrganizationCanvas(dirty, report);
  useEffect(() => {
    if (canvas.selectedId) setProperties(true);
  }, [canvas.selectedId]);
  const requestReplace = (action: () => void) => {
    if (saved) action();
    else setPendingReplace(() => action);
  };
  const load = (next: OrganizationSeed, nextName: string, id: number) => {
    canvas.init(null);
    setSeed(next);
    setName(nextName);
    setSample(id);
    setGeneration((v) => v + 1);
    setSaved(true);
  };
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(canvas.save(name)));
      setSaved(true);
      report(
        "Organization saved locally. Reload restores the design and viewport.",
      );
    } catch (e) {
      report(e instanceof Error ? e.message : "Save failed.", true);
    }
  };
  const exportFile = () => {
    try {
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(canvas.save(name), null, 2)], {
          type: "application/json",
        }),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = `${name.replace(/[^a-z0-9_-]/gi, "-").slice(0, 80) || "organization"}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      report("Version 2 organization exported as JSON.");
    } catch (e) {
      report(String(e), true);
    }
  };
  const addRuntime = (agent: Agent) => {
    const target =
      canvas.selected ?? canvas.values.find((n) => n.data.kind === "squad");
    if (!target || target.data.kind === "owner") {
      report("Select a Squad, shared group, or leadership Role first.");
      return;
    }
    canvas.addRuntime(
      target.id,
      target.data.kind === "squad" ? targetFunction : "Roster",
      agent,
    );
  };
  const delivery = canvas.values.some((n) => n.id === "squad-delivery");
  return (
    <div className="app-shell organization-shell">
      <header className="app-header">
        <div className="brand">
          <Telescope size={25} />
          <div>
            <strong>
              Lighthouse <span>UI Lab</span>
            </strong>
            <small>EXPERIMENT 002 · ORGANIZATION</small>
          </div>
        </div>
        <div className="design-title">
          <input
            aria-label="Design name"
            value={name}
            maxLength={160}
            onChange={(e) => {
              setName(e.target.value);
              dirty();
            }}
          />
          <span className="simulated-label">SIMULATED</span>
        </div>
        <div className="header-actions">
          <button
            onClick={() => {
              requestReplace(onFreeform);
            }}
          >
            Freeform lab <ArrowUpRight size={13} />
          </button>
          <button
            aria-label="Import organization"
            onClick={() => fileInput.current?.click()}
          >
            <Upload size={15} />
            Import
          </button>
          <button aria-label="Export organization" onClick={exportFile}>
            <Download size={15} />
            Export
          </button>
          <button className="primary" onClick={save}>
            <Save size={15} />
            Save locally
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          className="sr-only"
          tabIndex={-1}
          aria-label="Organization JSON file"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            try {
              if (f.size > 2_000_000)
                throw new Error("Design files must be smaller than 2 MB.");
              const next = restoreOrganization(await f.text());
              requestReplace(() => {
                load(next.seed, next.name, 0);
                setSaved(false);
                report(
                  "Imported design. Save locally to restore it here on reload. Version 1 canvas files are supported.",
                );
              });
            } catch (err) {
              report(
                err instanceof Error ? err.message : "Import failed.",
                true,
              );
            }
          }}
        />
      </header>
      <div className="org-project-bar">
        <label>
          Organization sample
          <select
            aria-label="Sample organization"
            value={sample}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (n)
                requestReplace(() => {
                  const s = makeSample(n);
                  load({ sample: s }, `Mealbox · ${s.name}`, n);
                  report(s.description);
                });
            }}
          >
            <option value={0}>Custom / saved organization</option>
            {[
              "Pair · 2 Runtimes",
              "Squad · 3 Runtimes",
              "Two Squads · 7 Runtimes",
              "Smallest Enterprise · 9 Runtimes",
              "Meal-kit company · 100 Runtimes",
            ].map((s, i) => (
              <option value={i + 1} key={s}>
                {i + 1}. {s}
              </option>
            ))}
          </select>
        </label>
        <span className="org-project-stat">
          <Users size={15} />
          {canvas.runtimeCount} Runtimes<span>·</span>
          {canvas.values.filter((n) => n.data.kind === "squad").length} Squads
          <span>·</span>
          {
            canvas.values.filter((n) => n.data.kind === "cross-group").length
          }{" "}
          shared groups
        </span>
        <button
          onClick={() => {
            requestReplace(() => {
              load({ sample: emptyOrganization() }, "Untitled organization", 0);
              report("Empty organization. Create a Squad to begin.");
            });
          }}
        >
          New empty organization
        </button>
      </div>
      <div className="workspace">
        <nav className="icon-rail" aria-label="Organization panels">
          <button
            aria-label="Toggle Object Library"
            aria-expanded={library}
            className={library ? "active" : ""}
            onClick={() => setLibrary(!library)}
          >
            <Layers2 size={20} />
          </button>
          <button
            aria-label="Toggle Properties"
            aria-expanded={properties}
            className={properties ? "active" : ""}
            onClick={() => setProperties(!properties)}
          >
            <SlidersHorizontal size={20} />
          </button>
          <div className="rail-spacer" />
          <span className="rail-sim">SIM</span>
        </nav>
        {library && (
          <aside className="library org-library" aria-label="Object Library">
            <div className="panel-heading">
              <h2>Object Library</h2>
              <button
                aria-label="Collapse Object Library"
                onClick={() => setLibrary(false)}
              >
                <PanelLeftClose size={16} />
              </button>
            </div>
            <p className="panel-intro">
              Shape the team. Explore the tradeoffs.
            </p>
            <button
              className="library-object"
              onClick={() => void canvas.create("squad")}
            >
              <Users size={18} />
              <span>
                <strong>Engineering Squad</strong>
                <small>Lead · Implementation · QA · Review</small>
              </span>
              <Plus size={14} />
            </button>
            <button
              className="library-object"
              onClick={() => void canvas.create("cross-group")}
            >
              <Network size={18} />
              <span>
                <strong>Cross-squad group</strong>
                <small>Shared service or guidance</small>
              </span>
              <Plus size={14} />
            </button>
            <div className="library-caption">SIMULATED RUNTIMES</div>
            <div className="search-field">
              <Search size={14} />
              <input
                aria-label="Search Runtime Agents"
                placeholder="Find an Agent…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <label className="add-function">
              Click-to-add function
              <select
                aria-label="Function for new Runtime"
                value={targetFunction}
                onChange={(e) =>
                  setTargetFunction(e.target.value as SeatFunction)
                }
              >
                {functions.map((fn) => (
                  <option key={fn}>{fn}</option>
                ))}
              </select>
            </label>
            <div className="runtime-library">
              {agents
                .filter((a) => a.toLowerCase().includes(search.toLowerCase()))
                .map((a) => (
                  <RuntimeTile
                    key={a}
                    agent={a}
                    onAdd={() => addRuntime(a)}
                    onPlace={canvas.addRuntime}
                  />
                ))}
            </div>
            <div className="org-outline">
              <span className="eyebrow">ORGANIZATION</span>
              {canvas.values
                .filter((n) => ["squad", "cross-group"].includes(n.data.kind))
                .map((n) => (
                  <button
                    key={n.id}
                    onClick={() => canvas.focus(n.id)}
                    className={n.id === canvas.selectedId ? "active" : ""}
                  >
                    <span>{n.data.name}</span>
                    <ArrowUpRight size={13} />
                  </button>
                ))}
            </div>
            <div className="library-bottom">
              <div className="sandbox-note">
                All activity is simulated.
                <br />
                No work executes. No messages are sent.
                <br />
                <br />
                Roles remain when Runtimes change.
              </div>
            </div>
          </aside>
        )}
        <main className="canvas-workspace">
          <div className="canvas-toolbar org-toolbar">
            <div className="toolbar-section">
              {!library && (
                <button
                  aria-label="Expand Object Library"
                  onClick={() => setLibrary(true)}
                >
                  <PanelLeftOpen size={16} />
                </button>
              )}
              <button
                className={!canvas.live ? "view-active" : ""}
                onClick={() => canvas.setView(false)}
              >
                <Network size={15} />
                Structure
              </button>
              <button
                className={canvas.live ? "view-active" : ""}
                onClick={() => {
                  canvas.setView(true);
                  setProperties(true);
                }}
              >
                <Activity size={15} />
                Live <span className="sim-word">simulated</span>
              </button>
              <span className="toolbar-divider" />
              <button
                aria-label="Undo"
                disabled={!canvas.canUndo}
                onClick={() => void canvas.undo()}
              >
                <Undo2 size={16} />
              </button>
              <button
                aria-label="Redo"
                disabled={!canvas.canRedo}
                onClick={() => void canvas.redo()}
              >
                <Redo2 size={16} />
              </button>
            </div>
            <div className="toolbar-section">
              {delivery && (
                <>
                  <button onClick={() => void canvas.leadScenario(true)}>
                    Lead offline
                  </button>
                  <button onClick={() => void canvas.leadScenario(false)}>
                    Reconnect Lead
                  </button>
                </>
              )}
              {canvas.live && (
                <button onClick={() => void canvas.nextSnapshot()}>
                  Next snapshot
                </button>
              )}
              <button
                aria-label="Toggle Properties panel"
                onClick={() => setProperties(!properties)}
              >
                <SlidersHorizontal size={17} />
              </button>
            </div>
          </div>
          <div className="canvas-stage org-stage">
            <OrganizationCanvas key={generation} seed={seed} session={canvas} />
            <div className="org-canvas-caption">
              <span className="eyebrow">
                MEALBOX · ORGANIZATION DESIGN STUDIO
              </span>
              <span>
                {canvas.live
                  ? "Simulated messages · recent snapshot"
                  : "Declared structure · no communication restrictions"}
              </span>
            </div>
            {!canvas.cardCount && (
              <div className="empty-canvas">
                <Users size={32} />
                <h2>What could your team become?</h2>
                <p>
                  Create a Squad or load a sample.
                  <br />
                  Experiment with the organization before operating it.
                </p>
              </div>
            )}
            <div className="org-legend">
              {canvas.live ? (
                <span>
                  ┄ Recent simulated communication · independent of structure
                </span>
              ) : (
                <>
                  <span>─ Orders</span>
                  <span>┄ Service requests</span>
                  <span>··· Guidance</span>
                </>
              )}
            </div>
            <div className="canvas-bottom-left">
              <div className="zoom-controls">
                <button
                  aria-label="Zoom out"
                  onClick={() => canvas.zoomBy(-0.1)}
                >
                  <Minus size={16} />
                </button>
                <span className="org-zoom">
                  {Math.round(canvas.zoom * 100)}%
                </span>
                <button aria-label="Zoom in" onClick={() => canvas.zoomBy(0.1)}>
                  <Plus size={16} />
                </button>
                <button aria-label="Fit organization" onClick={canvas.overview}>
                  <Maximize size={16} />
                </button>
                <button
                  disabled={!canvas.selected}
                  onClick={() => canvas.focus(canvas.selectedId)}
                >
                  Focus group
                </button>
              </div>
              <small>
                Zoom in for lanes and seats · Ctrl+scroll to zoom · Drag
                background to pan
              </small>
            </div>
          </div>
        </main>
        {properties && (
          <aside className="properties org-properties" aria-label="Properties">
            <div className="panel-heading">
              <h2>{canvas.live ? "Needs you" : "Properties"}</h2>
              <button
                aria-label="Collapse Properties"
                onClick={() => setProperties(false)}
              >
                <X size={17} />
              </button>
            </div>
            {canvas.live && (
              <div className="needs-you">
                <span className="simulated-label">SIMULATED SNAPSHOT</span>
                <details className="recent-messages">
                  <summary>
                    {canvas.messages.length} recent simulated messages
                  </summary>
                  {canvas.messages.map((m, i) => (
                    <button key={i} onClick={() => canvas.focus(m.target)}>
                      <strong>{m.summary}</strong>
                      <small>
                        {m.age}s ago · container-to-container communication
                      </small>
                    </button>
                  ))}
                </details>
                {canvas.needs.length ? (
                  canvas.needs.map((n, i) => (
                    <button
                      key={`${n.id}-${i}`}
                      onClick={() => canvas.focus(n.id)}
                    >
                      <AlertTriangle size={15} />
                      <span>
                        <strong>{n.text}</strong>
                        <small>{n.detail}</small>
                      </span>
                    </button>
                  ))
                ) : (
                  <p>No Owner input in this snapshot.</p>
                )}
                <p className="field-note">
                  These are example escalations and input requests, not evidence
                  of real work.
                </p>
                <h2 className="properties-subtitle">Properties</h2>
              </div>
            )}
            <OrganizationInspector canvas={canvas} />
          </aside>
        )}
      </div>
      <footer className="status-bar">
        <span
          role="status"
          aria-live="polite"
          className={`notice ${error ? "error" : ""}`}
        >
          <span className="status-dot" />
          {notice}
        </span>
        <div>
          <span>{canvas.runtimeCount} simulated Runtimes</span>
          <span className="save-status">
            {saved ? "Saved / sample" : "Unsaved"}
          </span>
          <span>Format v2 · no execution</span>
        </div>
      </footer>
      {pendingReplace && (
        <div className="help-backdrop">
          <section
            className="help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="replace-title"
          >
            <span className="eyebrow">UNSAVED ORGANIZATION</span>
            <h2 id="replace-title">Keep this design before switching?</h2>
            <p>
              Your current edits have not been saved locally. You can save them
              and continue, discard them, or keep editing.
            </p>
            <div className="replace-actions">
              <button onClick={() => setPendingReplace(null)} autoFocus>
                Keep editing
              </button>
              <button
                onClick={() => {
                  const action = pendingReplace;
                  setPendingReplace(null);
                  action();
                }}
              >
                Discard and continue
              </button>
              <button
                className="primary"
                onClick={() => {
                  try {
                    localStorage.setItem(
                      key,
                      JSON.stringify(canvas.save(name)),
                    );
                    const action = pendingReplace;
                    setPendingReplace(null);
                    action();
                  } catch (e) {
                    report(
                      e instanceof Error ? e.message : "Save failed.",
                      true,
                    );
                  }
                }}
              >
                Save and continue
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
