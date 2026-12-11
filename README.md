# Lighthouse UI Lab

An independent, browser-only UI laboratory. **Experiment 002** explores the
organization of a fictional meal-kit business, with five samples from **2 to 100
simulated Runtimes**. Nothing executes work or sends messages. Production
Lighthouse is separate.

`development` is the permanent working baseline, established from Experiment 002.
Start future feature branches from it and target Pull Requests to it, unless
Craig directs otherwise. `codex/canvas-experiment-001` is retained as a historical
comparison and recovery branch, not an active development branch.

![100-Runtime organization](docs/screenshots/experiment-002/sample-5-overview.jpg)

## Run on Windows

Install **Node.js 24.13 or newer** with npm. In your checkout of
`development`:

```powershell
npm ci
npm run dev
```

Open the loopback address Vite prints, normally **http://127.0.0.1:5173**.
The current evaluation server uses **http://127.0.0.1:5175**, launched with
`npm run dev -- --port 5175 --strictPort`. No backend, Python, database, Docker,
Tauri, paid dependency or account is needed. Stop Vite before reinstalling npm
dependencies on Windows; loaded native modules can otherwise be locked.

```powershell
npm test
npm run build
npm run preview
```

## Try the organization canvas

1. Load Pair (2), Squad (3), Two Squads (7), Smallest Enterprise (9), or Meal-kit
   company (100) with the sample picker. **Fit organization** shows the overview;
   **Explore group** or a name in the left outline opens detail. Drag background
   to pan; Ctrl+scroll or +/− zooms. Both panels can collapse.
2. Click a seat to open **Properties**. Change its Role, Runtime name, Agent,
   status or specialization. Generalists cover remaining scope. Empty functions
   show Lead fallback and peer checking; only one-Runtime Squads show self-check.
3. Drag a provider tile onto a detailed function lane, or select a group and
   click a tile using **Click-to-add function**. Create/name a Squad or shared
   group with the library and Properties. **New empty organization** keeps the
   Owner and vacant leadership, with no Squads or Runtimes.
4. Properties can combine selected seats into a Pool, add/remove members, edit
   queue counts and move specialists/Pools to shared groups. Clear the current
   Lead designation before marking another individual seat. Select a leadership
   card to fill or vacate it.
5. In sample 4 or 5, click **Lead offline**. Delivery's contracts, new breakdowns
   and acceptance wait while other work continues. Choose an **Acting Lead** in
   Properties. **Reconnect Lead** preserves it; **End acting promotion** ends it.
6. **Live** shows simulated statuses, recent message lines and **Needs you**.
   **Next snapshot** advances the simulation manually.
7. **Save locally** restores the organization and viewport on reload in the same
   browser/address. **Export / Import** round trip version 2 JSON, including
   identities, Pools and acting assignments. Version 1 files also load. Invalid
   imports preserve visible work. Replacing unsaved work opens a visible dialog
   with Keep editing, Discard and continue, or Save and continue.

Only three organizational edits are refused: a second Squad Lead, a Pool as Lead,
and removing the last Implementation seat. Other departures show notices.
Undo/redo uses Grafloria's native history.

## Original canvas and implementation

**Freeform lab** retains Experiment 001's Role, Group, Activity, Decision,
Approval, Start and End objects, separate local save and version 1 exports.
Return with **Organization canvas**. Use freeform mode to edit legacy workflows;
loading a v1 file in organization mode preserves its graph without converting it
into Squads.

React 19.3.1, TypeScript 7.0.2, Vite 8.4.2, Tailwind 4.3.5, Lucide 1.89.0;
Grafloria React **0.14.0**, engine **0.6.4**, renderer **0.7.5**, element **0.8.2**.
No dependencies were added or upgraded for Experiment 002.

`src/data/organization.ts` holds vocabulary, samples and derived rules.
`src/components/` holds the inspector and Runtime palette. `src/canvas/` contains
all Grafloria integration, cards, persistence and tests. The live native model
owns organization data and graph geometry; React reads projections.

## Evidence and limits

See the [Experiment 002 report and screenshots](docs/experiment-002.md) for exact
checks, findings and open design questions, and [Experiment 001](docs/experiment-001.md)
for the original canvas evidence. **14 tests and the production build pass**.
Required organization interactions were exercised in the in-app browser, with
1600×1000 and 1280×800 desktop layouts inspected. Craig's hands-on acceptance
remains open.

The 100-Runtime sample uses **12 native graph nodes** with internal seat/Pool
data. This is not a 100-node rendering benchmark. Request tracing, observed
boundary suggestions, queue scheduling, mobile/cross-browser coverage and
production readiness remain deferred. Native nested/collapsed groups were
probed headlessly; the UI uses semantic zoom and still rejects collapsed native
group imports.

Grafloria declares MIT and vendors EPL-2.0 ELK; [notices](public/THIRD_PARTY_NOTICES.txt)
are retained. `npm audit` still reports **five moderate entries** from one
underlying transitive uuid advisory. Vite retains its large-chunk warning
(main ~458 KB gzip; separate ELK ~448 KB). Details are in the report.
