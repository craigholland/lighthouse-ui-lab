# Canvas Experiment 001 — findings and verification

This is engineering evidence for an experimental UI, not Craig's hands-on
acceptance or a production-readiness claim. Verification used Windows,
Node 24.13.0, npm 11.8.0, and the ChatGPT in-app browser. Source/package research
and graphical checks were performed in this assignment.

## Dependency and license review

The official [React guide](https://grafloria.com/learn/react/),
[state guide](https://grafloria.com/learn/react-state-and-data/),
[groups guide](https://grafloria.com/learn/groups/), and
[instance reference](https://grafloria.com/learn/the-instance/) were read.
The official [source](https://github.com/grafloria/grafloria) was inspected at
`fc339ab27a0ffcad6fe3ca52198a05e0699d27e5`, including the React n8n workflow,
Visio editor/controller, dashboard builder, renderer pointer binder, command
implementations, serializer, and connection state manager. The n8n execution
model and dashboard functionality were not imported into the Lab.

Published declarations and JavaScript in the **installed packages** determined
the APIs actually used. This matters: `toNodeSpec()` omits explicit ports, and
`engine.deleteSelection()` reads a selection store the renderer does not populate.
The Lab explicitly projects saved port IDs/types and removes selected models via
native remove commands, batched on the library's own history.

| Direct package        | Locked version | License in package manifest |
| --------------------- | -------------- | --------------------------- |
| `@grafloria/react`    | 0.14.0         | MIT                         |
| `@grafloria/engine`   | 0.6.4          | MIT                         |
| `@grafloria/renderer` | 0.7.5          | MIT                         |
| `@grafloria/element`  | 0.8.2          | MIT                         |

The React peer contract requires engine ^0.6.0, renderer ^0.7.0, element ^0.8.0,
and React/DOM 17, 18, or 19. Installed versions satisfy that contract.

The engine vendors eventemitter3 5.0.1 (MIT), dagre 1.1.5 plus graphlib (MIT),
lemonadejs 5.3.2 (MIT), and **elkjs 0.11.0 (EPL-2.0)**. Their actual shipped
license headers were inspected and copied in full into
[runtime notices](../public/THIRD_PARTY_NOTICES.txt). The four Grafloria npm
packages omit standalone LICENSE files, so the official repository's MIT text
is also preserved. ELK remains unmodified, with its source link and license
retained; no ELK auto-layout is invoked. Vite emits it as a separate lazy chunk.
No paid SDK, subscription, account, or alternate graph library was introduced.

## Native and custom capability matrix

| Capability                              | Implementation                                                               | Evidence / limit                                                                                                                  |
| --------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Move cards; attached connections update | Native renderer/engine                                                       | Dragged Software Engineer; inspected changed card bounds and curved edge endpoints                                                |
| Drag-to-connect                         | Native pointer interaction                                                   | Reviewer OUT → Approval IN increased links from 5 to 6                                                                            |
| Click-to-connect                        | Small pointer bridge to native ConnectionStateManager                        | Lead OUT → Activity IN increased links from 4 to 5; no replacement routing/graph machinery                                        |
| Cancel connection                       | Native cancellation + bridge state cleanup                                   | Clicked OUT then Escape; prompt dismissed with no extra link                                                                      |
| Property edits                          | Native SetNodeDataCommand + custom React inspector                           | Edited Lead's name/description and saw card text update; undo restored prior description                                          |
| Object/edge deletion                    | Native remove commands + model-selection bridge                              | End deletion changed 9→8 objects; individual line deletion changed 6→5 links; undo restored it                                    |
| Undo/redo                               | Native CommandManager                                                        | Property edit, paste, and removal exercised with toolbar; one shared history                                                      |
| Copy/paste                              | Native engine clipboard commands                                             | Copied Activity and pasted; undo/redo changed object count as expected                                                            |
| Duplicate                               | Same native copy then paste                                                  | Properties button duplicated Lead (6 to 7 objects); undo restored 6                                                                |
| Multi-selection                         | Native Shift-click                                                           | Selected Activity + Decision and created a two-member Group                                                                       |
| Group containment/movement              | Native GroupModel and group drag/membership                                  | Moved example frame and its cards together; grouped and ungrouped two cards without losing them; changed membership via inspector |
| Drag into/out of group                  | Native membership-on-drop enabled                                            | Available integration, but this specific drag gesture not independently demonstrated                                              |
| Group resize                            | Native setFrame + tiny undoable inspector command                            | Changed example group width 912→960; geometry survived export/reload                                                              |
| Pan / zoom / fit / minimap              | Native ViewportController and plugins                                        | Dragged background, zoomed via controls, fit, and clicked minimap; rendered bounds/camera changed                                 |
| Curved / orthogonal lines               | Native path type/router                                                      | Both visibly rendered, retained after import                                                                                      |
| Alignment guides                        | Native enableHelperLines configuration                                       | Enabled; appearance not independently demonstrated                                                                                |
| Save / import / export                  | Native serializer + Lab envelope, validation, LocalStorage and file controls | Browser reload and export/import restored edited 8-object, 6-link, 1-group graph; malformed version preserved it                  |

Nested and collapsed groups exist in the engine source but were not exposed or
demonstrated here. Collapsed imports are rejected explicitly. Drag handles for
group resize, node snap-to-grid, marquee selection, and auto layout are deferred.
No production grouping, organizational relationships, communication semantics,
or workflow transitions should be inferred from visual placement or connections.

## Verification results

- `npm install`: successful, 52 packages initially installed. Full lock committed.
- `npm ci`: clean lockfile reinstall performed before delivery.
- `npm ls --depth=0`: compatible resolved versions; no missing peers.
- `npm test`: five focused tests pass, zero skips. Covers native serialization
  round trip (properties, IDs, geometry, ports, links, group members, camera),
  malformed/future documents, invalid properties/geometry, duplicate IDs,
  dangling endpoints, size limits, and unsupported collapsed groups.
- `npm run build`: TypeScript compilation and production Vite build pass.
  Vite warns about the ~1.50 MB main chunk (~444 KB gzip); ELK's ~1.45 MB lazy
  chunk (~448 KB gzip) is emitted but not requested for these interactions.
- Browser: launched at `http://127.0.0.1:5174/`; exercised the matrix above,
  clicked library creation and HTML drag/drop, empty canvas and Demo restore,
  panel collapse/expansion, object property editing, and version-error import.
  Desktop layout checked at 1600×1000 and a narrower desktop breakpoint.
  Browser console had no errors/warnings during the final interaction checks.
- `git diff --check`: clean before commit. Production Lighthouse's pre-existing
  untracked `docs/reviews/`, `help/`, and `poetry.lock` remained untouched.

`npm audit` reports five **moderate** entries: one underlying
[uuid buffer-bounds advisory](https://github.com/advisories/GHSA-w5hq-g745-h8pq)
for uuid 9.0.1 and the four Grafloria packages depending on it. The installed
engine imports `v4`; the advisory describes v3/v5/v6 with caller-supplied buffers.
This bounds exposure in the inspected usage; it does not make the audit clean.
No upstream fix or forced major-version override was applied.

## Suitability assessment

Grafloria looks useful for continued Organization/Workflow Designer experiments:
dragging, port connections, routing, groups, viewport/minimap, history, and the
clipboard came from the library. We did not need to build a graph engine.
Click-to-connect and selection/persistence mismatches needed small integrations.
Those mismatches, incomplete spec projection, the large baseline bundle, mixed
vendored licenses, and the unresolved transitive advisory are material findings.
Native grouping UI and larger graph behavior need more hands-on exploration.
This experiment does not establish stability at 100 objects/Runtimes or justify
production adoption. Craig can now evaluate the interaction model directly.
