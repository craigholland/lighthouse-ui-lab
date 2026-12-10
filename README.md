# Lighthouse UI Lab

A small, independent UI/UX laboratory for Lighthouse. **Canvas Experiment 001** is
a dark slate and teal design workspace you can actually manipulate. Its objects
are visual sketches of organizations and processes, with no operational meaning.
It neither requires nor modifies production Lighthouse.

## Run on Windows

Install **Node.js 24.13 or newer** with npm. From this repository in PowerShell:

```powershell
cd K:\keven\codex_repo\lighthouse-ui-lab
npm install
npm run dev
```

Open the loopback address printed by Vite, normally **http://127.0.0.1:5173**.
Use the same browser and address to restore locally saved work. For an exact
lockfile installation, use `npm ci` in place of `npm install`.
Stop the development server with Ctrl+C before reinstalling dependencies on
Windows; loaded native npm modules can otherwise be locked by the running server.

```powershell
npm test
npm run build
npm run preview
```

No Python, containers, database, paid account, or hosted service is needed.
The development server binds to loopback. The verified evaluation server used
`npm run dev -- --port 5174 --strictPort` at **http://127.0.0.1:5174**.

## Play with it

- Drag Role, Group, Activity, Decision, Approval, Start, or End from the Object
  Library; clicking an entry adds it near the center. Search filters the library.
- Drag cards freely. Click **OUT**, then **IN** to connect, or drag between ports.
  **Escape** or clicking outside the canvas cancels a pending click connection.
  Self-connections, duplicates, and input-to-input links are rejected by the engine.
- Select a card to open Properties. Change its name, description, or accent color.
  Select a line to remove it individually. **Delete** on the canvas removes selection.
- **Shift-click** selects several cards. Use toolbar copy/paste or the Properties
  duplicate button. **Ctrl+Z / Ctrl+Shift+Z** undo/redo; Ctrl+C/V work on the canvas.
- Add an empty Group or group selected cards. Drag the group frame to move members.
  Drag cards into/out of frames or use the Visual group field. Select a group in
  Properties' group list to rename, describe, resize by dimensions, or **Ungroup**.
- Drag empty background or scroll to pan; **Ctrl+scroll** zooms. Use the zoom
  buttons, percentage reset, Fit, and minimap. Both side panels collapse.
- Switch between curved and orthogonal connection routing. This visual preference
  is outside undo history and applies to new connections too.
- **Save locally** keeps one design in this browser's LocalStorage. Reload restores
  it. **Export / Import** round trip JSON, including ports, groups, and camera.
  Invalid/unsupported imports leave the displayed design untouched. New, Demo,
  and successful Import replace the canvas and reset its edit history.
- **Demo** restores the example. **New** starts empty. Both ask before replacing
  unsaved work. Save is explicit; closing without saving discards subsequent edits.

## Stack and boundaries

React 19.3.1, TypeScript 7.0.2, Vite 8.4.2, Tailwind CSS 4.3.5, Lucide React 1.89.0;
Grafloria React **0.14.0**, engine **0.6.4**, renderer **0.7.5**, element **0.8.2**.
All direct versions and the full npm dependency graph are locked.

`src/App.tsx` owns the shell; `src/data/` owns experimental vocabulary and example
content; `src/components/` owns shared icon presentation. `src/canvas/` contains
Grafloria integration, cards, persistence validation, and focused tests. The live
Grafloria model is the only graph authority. We use its native history/commands;
the panel is a view of the live model, not a second graph store.

## Findings and limits

The required primary interactions were exercised in the browser. See the
[evidence and native/custom capability matrix](docs/experiment-001.md) for exact
checks and limits. Craig's hands-on design acceptance remains open.

Nested/collapsed groups, drag-handle group resizing, node snap-to-grid, marquee
selection, auto layout, and YAML are deferred. Alignment guide configuration is
enabled but guide appearance was not independently demonstrated. Touch/mobile,
100-Runtime capacity, production readiness, and cross-browser compatibility are
not established. This is a desktop workstation prototype.

Grafloria's packages declare MIT; its bundled ELK dependency is EPL-2.0. Full
[third-party notices](public/THIRD_PARTY_NOTICES.txt) include the unmodified ELK
source link and licenses. Nothing requires payment or a subscription.

`npm audit` reports **five moderate findings**, all from the engine's transitive
`uuid@9.0.1` advisory and its propagation through the four Grafloria packages.
No upstream fix is offered for this dependency graph. The advisory concerns
UUID v3/v5/v6 buffer handling; inspected Grafloria code imports UUID v4.
No forced dependency override was applied. The production build also warns about
a large main bundle (~444 KB gzip); unused ELK is a separate lazy chunk (~448 KB).

No real Project Roles, Runtime assignments, permission enforcement, messaging,
monitoring, workflow execution, or production blueprint schemas are implemented.
