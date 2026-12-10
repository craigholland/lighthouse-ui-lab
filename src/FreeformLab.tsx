import { useCallback, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { DiagramInstance } from "@grafloria/react";
import {
  Telescope,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Search,
  Save,
  Download,
  Upload,
  Undo2,
  Redo2,
  Copy,
  ClipboardPaste,
  Trash2,
  Plus,
  Minus,
  Maximize,
  MousePointer2,
  HelpCircle,
  X,
  Check,
  Group,
  FilePlus2,
  RotateCcw,
  Layers2,
} from "lucide-react";
import { Canvas, useCanvas } from "./canvas/Canvas";
import type { CanvasSeed } from "./canvas/Canvas";
import { readFile, storageKey } from "./canvas/persistence";
import { catalog, kinds } from "./data/design";
import type { ObjectKind, Routing } from "./data/design";
import { ObjectIcon } from "./components/ObjectIcon";

function initialDesign() {
  try {
    const text = localStorage.getItem(storageKey);
    if (text) {
      const { file, model } = readFile(text);
      return {
        seed: { model, camera: file.camera },
        name: file.name,
        routing: file.routing,
        notice: "Restored your locally saved design.",
      };
    }
  } catch {
    return {
      seed: {},
      name: "Engineering studio",
      routing: "bezier" as Routing,
      notice:
        "The saved design could not be read. Your saved copy is untouched; the example is open.",
    };
  }
  return {
    seed: {},
    name: "Engineering studio",
    routing: "bezier" as Routing,
    notice:
      "Welcome. Drag an object in, or connect two ports to start exploring.",
  };
}

export default function App() {
  const [initial] = useState(initialDesign);
  const [seed, setSeed] = useState<CanvasSeed>(initial.seed);
  const [generation, setGeneration] = useState(0);
  const [api, setApi] = useState<DiagramInstance | null>(null);
  const [name, setName] = useState(initial.name);
  const [routing, setRouting] = useState<Routing>(initial.routing);
  const [library, setLibrary] = useState(true);
  const [properties, setProperties] = useState(false);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState(initial.notice);
  const [error, setError] = useState(false);
  const [help, setHelp] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dirty = useCallback(() => setSaved(false), []);
  const canvas = useCanvas(api, dirty, routing);
  const feedback = (message: string, failed = false) => {
    setNotice(message);
    setError(failed);
  };
  const act = async (action: () => unknown) => {
    try {
      await action();
    } catch (e) {
      feedback(
        e instanceof Error ? e.message : "The edit could not be completed.",
        true,
      );
    }
  };
  const replace = (
    next: CanvasSeed,
    nextName: string,
    nextRouting: Routing,
  ) => {
    setApi(null);
    setSeed(next);
    setGeneration((g) => g + 1);
    setName(nextName);
    setRouting(nextRouting);
    setSaved(false);
  };
  const confirmReplace = () =>
    saved ||
    window.confirm(
      "Replace the current canvas? Save or export first if you want to keep these edits.",
    );
  const save = () =>
    act(() => {
      localStorage.setItem(
        storageKey,
        JSON.stringify(canvas.save(name, routing)),
      );
      setSaved(true);
      feedback("Design saved in this browser. Reload to restore it.");
    });
  const exportFile = () =>
    act(() => {
      const blob = new Blob(
        [JSON.stringify(canvas.save(name, routing), null, 2)],
        { type: "application/json" },
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${name.replace(/[^a-z0-9_-]/gi, "-").slice(0, 80) || "design"}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      feedback("Design exported as JSON.");
    });
  const importText = (text: string) => {
    // All validation and detached reconstruction happen before asking to replace.
    const { file, model } = readFile(text);
    if (model.getNodes().some((n) => n.type === "org-card"))
      throw new Error("Open organization files in Experiment 002.");
    if (confirmReplace()) {
      replace({ model, camera: file.camera }, file.name, file.routing);
      feedback("Design imported. Save to keep it in this browser.");
    }
  };
  const selected = canvas.node;
  const selectedGroup = canvas.group;
  const data = selected?.data;
  const total = canvas.counts.nodes + canvas.groups.length;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <Telescope size={25} strokeWidth={1.6} />
          <div>
            <strong>
              Lighthouse <span>UI Lab</span>
            </strong>
            <small>CANVAS EXPERIMENT 001</small>
          </div>
        </div>
        <div className="design-title">
          <label className="sr-only" htmlFor="design-name">
            Design name
          </label>
          <input
            id="design-name"
            maxLength={160}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              dirty();
            }}
          />
          <span className="draft-label">EXPERIMENTAL</span>
        </div>
        <div className="header-actions">
          <button onClick={() => fileInput.current?.click()}>
            <Upload size={15} />
            <span>Import</span>
          </button>
          <button onClick={exportFile}>
            <Download size={15} />
            <span>Export</span>
          </button>
          <button className="primary" onClick={save}>
            <Save size={15} />
            Save locally
          </button>
        </div>
        <input
          className="sr-only"
          tabIndex={-1}
          type="file"
          accept=".json,application/json"
          ref={fileInput}
          aria-label="Import design file"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f)
              void act(async () => {
                if (f.size > 2_000_000)
                  throw new Error("Design files must be smaller than 2 MB.");
                importText(await f.text());
              });
            e.target.value = "";
          }}
        />
      </header>

      <div className="workspace">
        <nav className="icon-rail" aria-label="Canvas panels">
          <button
            aria-label="Toggle Object Library"
            aria-expanded={library}
            className={library ? "active" : ""}
            onClick={() => setLibrary(!library)}
          >
            <Layers2 size={21} />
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
          <button
            aria-label="Canvas help"
            aria-expanded={help}
            onClick={() => setHelp(!help)}
          >
            <HelpCircle size={20} />
          </button>
        </nav>

        {library && (
          <aside className="library" aria-label="Object Library">
            <div className="panel-heading">
              <h2>Object Library</h2>
              <button
                className="icon-button"
                aria-label="Collapse Object Library"
                onClick={() => setLibrary(false)}
              >
                <PanelLeftClose size={17} />
              </button>
            </div>
            <p className="panel-intro">A few pieces. Endless possibilities.</p>
            <div className="search-field">
              <Search size={15} />
              <input
                aria-label="Search objects"
                placeholder="Find an object…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <kbd>/</kbd>
            </div>
            <div className="library-caption">
              DRAG TO PLACE <span>OR CLICK TO ADD</span>
            </div>
            <div className="object-list">
              {kinds
                .filter((kind) =>
                  `${kind} ${catalog[kind].description}`.includes(
                    search.toLowerCase(),
                  ),
                )
                .map((kind) => (
                  <button
                    key={kind}
                    className="library-object"
                    draggable
                    style={
                      {
                        "--object-accent": catalog[kind].color,
                      } as CSSProperties
                    }
                    onDragStart={(e) => {
                      e.dataTransfer.setData(
                        "application/x-lighthouse-object",
                        kind,
                      );
                      e.dataTransfer.effectAllowed = "copy";
                    }}
                    onClick={() => void act(() => canvas.add(kind))}
                    aria-label={`Add ${catalog[kind].name}`}
                  >
                    <span className="library-symbol">
                      <ObjectIcon kind={kind} size={19} />
                    </span>
                    <span>
                      <strong>{catalog[kind].name}</strong>
                      <small>{catalog[kind].description}</small>
                    </span>
                    <Plus size={14} className="add-symbol" />
                  </button>
                ))}
            </div>
            <div className="library-bottom">
              <span className="eyebrow">A SPACE TO EXPLORE</span>
              <p>
                Arrange an organization.
                <br />
                Sketch a process. See what fits.
              </p>
              <div className="sandbox-note">
                Visual objects only.
                <br />
                Nothing here runs or sends messages.
              </div>
            </div>
          </aside>
        )}

        <main className="canvas-workspace">
          <div className="canvas-toolbar">
            <div className="toolbar-section">
              {!library && (
                <button
                  aria-label="Expand Object Library"
                  onClick={() => setLibrary(true)}
                >
                  <PanelLeftOpen size={17} />
                </button>
              )}
              <MousePointer2 size={16} className="accent" />
              <span>Design canvas</span>
              <span className="toolbar-divider" />
              <button
                aria-label="Undo"
                title="Undo · Ctrl+Z"
                disabled={!canvas.canUndo}
                onClick={() => void act(canvas.undo)}
              >
                <Undo2 size={17} />
              </button>
              <button
                aria-label="Redo"
                title="Redo · Ctrl+Shift+Z"
                disabled={!canvas.canRedo}
                onClick={() => void act(canvas.redo)}
              >
                <Redo2 size={17} />
              </button>
              <button
                aria-label="Copy selection"
                title="Copy · Ctrl+C"
                disabled={!canvas.nodes.length}
                onClick={() => void act(canvas.copy)}
              >
                <Copy size={16} />
              </button>
              <button
                aria-label="Paste"
                title="Paste · Ctrl+V"
                disabled={!canvas.hasClipboard}
                onClick={() => void act(canvas.paste)}
              >
                <ClipboardPaste size={16} />
              </button>
              <button
                aria-label="Group selection"
                title="Group selected objects"
                disabled={!canvas.nodes.length}
                onClick={() => void act(canvas.groupSelection)}
              >
                <Group size={17} />
              </button>
            </div>
            <div className="toolbar-section">
              <label className="routing-label">
                Connections{" "}
                <select
                  aria-label="Connection routing"
                  value={routing}
                  onChange={(e) => {
                    const next = e.target.value as Routing;
                    setRouting(next);
                    canvas.route(next);
                  }}
                >
                  <option value="bezier">Curved</option>
                  <option value="orthogonal">Orthogonal</option>
                </select>
              </label>
              <button
                aria-label="Toggle Properties panel"
                aria-expanded={properties}
                className={properties ? "toggled" : ""}
                onClick={() => setProperties(!properties)}
              >
                <SlidersHorizontal size={17} />
              </button>
            </div>
          </div>
          <div
            className="canvas-stage"
            ref={stage}
            onDragOver={(e) => {
              if (
                e.dataTransfer.types.includes("application/x-lighthouse-object")
              ) {
                e.preventDefault();
                e.dataTransfer.dropEffect = "copy";
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              const kind = e.dataTransfer.getData(
                "application/x-lighthouse-object",
              ) as ObjectKind;
              if (api && kinds.includes(kind))
                void act(() =>
                  canvas.add(
                    kind,
                    api.viewport.clientToWorld(
                      e.clientX,
                      e.clientY,
                      api.container.getBoundingClientRect(),
                    ),
                  ),
                );
            }}
          >
            <Canvas
              key={generation}
              seed={seed}
              onReady={(next) => {
                setApi(next);
                setSaved(!!seed.model);
              }}
              onInspect={() => setProperties(true)}
            />
            <div className="canvas-caption">
              <span className="eyebrow">THE POSSIBILITIES ARE STILL OPEN</span>
              <span>Make something worth exploring.</span>
            </div>
            {total === 0 && (
              <div className="empty-canvas">
                <Layers2 size={32} />
                <h2>A little room to think.</h2>
                <p>
                  Drag an object from the library
                  <br />
                  and start connecting your ideas.
                </p>
              </div>
            )}
            {canvas.connecting && (
              <div className="connection-prompt">
                Choose an input port to connect <kbd>Esc</kbd> to cancel
              </div>
            )}
            <div className="canvas-bottom-left">
              <div className="zoom-controls">
                <button
                  aria-label="Zoom out"
                  onClick={() => api?.viewport.zoomBy(-0.1)}
                >
                  <Minus size={16} />
                </button>
                <button
                  aria-label="Reset zoom to 100 percent"
                  className="zoom-number"
                  onClick={() => api?.viewport.setZoom(1)}
                >
                  {Math.round(canvas.zoom * 100)}%
                </button>
                <button
                  aria-label="Zoom in"
                  onClick={() => api?.viewport.zoomBy(0.1)}
                >
                  <Plus size={16} />
                </button>
                <span />
                <button
                  aria-label="Fit to view"
                  title="Fit to view"
                  onClick={() => api?.fitView(70)}
                >
                  <Maximize size={16} />
                </button>
              </div>
              <small>
                Drag or scroll to pan · Ctrl+scroll to zoom · Shift-click to
                select
              </small>
            </div>
          </div>
        </main>

        {properties && (
          <aside className="properties" aria-label="Properties">
            <div className="panel-heading">
              <h2>Properties</h2>
              <button
                className="icon-button"
                aria-label="Collapse Properties"
                onClick={() => setProperties(false)}
              >
                <X size={17} />
              </button>
            </div>
            {selected || selectedGroup ? (
              <div className="property-content">
                <div className="inspector-type">
                  <ObjectIcon kind={selectedGroup ? "group" : data!.kind} />
                  <span>
                    {selectedGroup
                      ? "VISUAL GROUP"
                      : catalog[data!.kind as ObjectKind].name.toUpperCase()}
                  </span>
                </div>
                <label>
                  Name
                  <input
                    aria-label="Object name"
                    maxLength={160}
                    value={selectedGroup?.name ?? data!.name}
                    onChange={(e) =>
                      void act(() =>
                        selectedGroup
                          ? canvas.editGroup({ name: e.target.value })
                          : canvas.edit({ name: e.target.value }),
                      )
                    }
                  />
                </label>
                <label>
                  Description
                  <textarea
                    aria-label="Object description"
                    maxLength={2000}
                    rows={4}
                    value={
                      selectedGroup?.getMetadata("description") ??
                      data?.description ??
                      ""
                    }
                    onChange={(e) =>
                      void act(() =>
                        selectedGroup
                          ? canvas.editGroup({ description: e.target.value })
                          : canvas.edit({ description: e.target.value }),
                      )
                    }
                    placeholder="What does this object represent?"
                  />
                </label>
                {!selectedGroup && (
                  <>
                    <label className="color-field">
                      Accent color
                      <input
                        aria-label="Object accent color"
                        type="color"
                        value={data!.color}
                        onChange={(e) =>
                          void act(() => canvas.edit({ color: e.target.value }))
                        }
                      />
                      <code>{data!.color}</code>
                    </label>
                    <label>
                      Visual group
                      <select
                        aria-label="Object visual group"
                        value={
                          canvas.groups.find((g) => g.members.has(selected!.id))
                            ?.id ?? ""
                        }
                        onChange={(e) =>
                          void act(() => canvas.membership(e.target.value))
                        }
                      >
                        <option value="">No group</option>
                        {canvas.groups.map((g) => (
                          <option value={g.id} key={g.id}>
                            {g.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </>
                )}
                {selectedGroup && (
                  <>
                    <p className="field-note">
                      Move the frame to carry its members. Resize with the
                      dimensions below.
                    </p>
                    <div className="dimensions">
                      {(["width", "height"] as const).map((d) => (
                        <label key={d}>
                          {d}
                          <input
                            aria-label={`Group ${d}`}
                            type="number"
                            min={100}
                            max={5000}
                            value={Math.round(selectedGroup.size?.[d] ?? 200)}
                            onChange={(e) => {
                              const n = Number(e.target.value);
                              if (n >= 100 && n <= 5000)
                                void act(() => canvas.editGroup({ [d]: n }));
                            }}
                          />
                        </label>
                      ))}
                    </div>
                    <p className="field-note">
                      {selectedGroup.members.size} member(s). Removing the group
                      keeps its objects.
                    </p>
                  </>
                )}
                <div className="object-id">
                  <span>OBJECT ID</span>
                  <code>{selectedGroup?.id ?? selected!.id}</code>
                </div>
                {canvas.nodes.length > 1 && (
                  <p className="field-note">
                    {canvas.nodes.length} objects selected. Group, copy,
                    duplicate, and delete apply to the selection.
                  </p>
                )}
                <div className="inspector-actions">
                  {!selectedGroup && (
                    <button onClick={() => void act(canvas.duplicate)}>
                      <Copy size={15} />
                      Duplicate
                    </button>
                  )}
                  <button
                    className="danger"
                    onClick={() => void act(canvas.remove)}
                  >
                    <Trash2 size={15} />
                    {selectedGroup ? "Ungroup" : "Delete selection"}
                  </button>
                </div>
              </div>
            ) : canvas.edges.length ? (
              <div className="property-content">
                <div className="inspector-type">CONNECTION</div>
                <p className="field-note">
                  {canvas.edges.length} connection(s) selected. These lines are
                  illustrative relationships.
                </p>
                <button
                  className="danger"
                  onClick={() => void act(canvas.remove)}
                >
                  <Trash2 size={15} />
                  Delete connection
                </button>
              </div>
            ) : (
              <div className="inspector-empty">
                <MousePointer2 size={27} />
                <h3>A closer look</h3>
                <p>
                  Select an object to edit its name, description, and
                  appearance.
                </p>
              </div>
            )}
            {canvas.groups.length > 0 && (
              <div className="group-list">
                <span className="eyebrow">VISUAL GROUPS</span>
                {canvas.groups.map((g) => (
                  <button
                    key={g.id}
                    className={g === selectedGroup ? "active" : ""}
                    onClick={() => canvas.selectGroup(g.id)}
                  >
                    <Group size={15} />
                    <span>{g.name}</span>
                    <small>{g.members.size}</small>
                  </button>
                ))}
              </div>
            )}
          </aside>
        )}
      </div>
      <footer className="status-bar">
        <span
          className={error ? "notice error" : "notice"}
          role="status"
          aria-live="polite"
        >
          {saved ? <Check size={13} /> : <span className="status-dot" />}
          {notice}
        </span>
        <div>
          <span>{canvas.counts.nodes} objects</span>
          <span>{canvas.counts.edges} connections</span>
          <span>{canvas.groups.length} groups</span>
          <span className="save-status">
            {saved ? "Saved locally" : "Unsaved"}
          </span>
          <button
            onClick={() => {
              if (confirmReplace()) {
                replace({ empty: true }, "Untitled design", "bezier");
                feedback("Empty canvas ready.");
              }
            }}
          >
            <FilePlus2 size={13} />
            New
          </button>
          <button
            onClick={() => {
              if (confirmReplace()) {
                replace({}, "Engineering studio", "bezier");
                feedback("Demonstration design loaded.");
              }
            }}
          >
            <RotateCcw size={13} />
            Demo
          </button>
        </div>
      </footer>
      {help && (
        <div className="help-backdrop" onClick={() => setHelp(false)}>
          <section
            className="help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="icon-button help-close"
              aria-label="Close help"
              onClick={() => setHelp(false)}
            >
              <X size={19} />
            </button>
            <span className="eyebrow">CANVAS EXPERIMENT 001</span>
            <h2 id="help-title">A workspace for what comes next.</h2>
            <p>
              Build a visual sketch of an organization or a process. Objects and
              connections are experimental; they do not assign Runtimes, send
              messages, or execute workflows.
            </p>
            <dl>
              <dt>Add an object</dt>
              <dd>Drag from the library, or click its entry.</dd>
              <dt>Connect</dt>
              <dd>
                Click OUT, then IN. Or drag between ports. Escape cancels.
              </dd>
              <dt>Navigate</dt>
              <dd>
                Drag or scroll to pan. Ctrl+scroll zooms. Use Fit to see
                everything.
              </dd>
              <dt>Edit & select</dt>
              <dd>
                Select a card and open Properties. Shift-click adds to
                selection. Delete removes it.
              </dd>
              <dt>History & clipboard</dt>
              <dd>
                Ctrl+Z / Ctrl+Shift+Z. Ctrl+C / Ctrl+V while focused on the
                canvas.
              </dd>
              <dt>Groups</dt>
              <dd>
                Group a selection or add an empty Group. Drag cards in/out. Edit
                group dimensions in Properties.
              </dd>
              <dt>Keep your work</dt>
              <dd>
                Save locally restores on reload at the same browser address.
                Export JSON for a portable copy.
              </dd>
            </dl>
            <button className="primary" onClick={() => setHelp(false)}>
              Back to exploring
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
