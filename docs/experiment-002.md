# Canvas Experiment 002 — findings and verification

The required organization views and interactions are implemented and browser
verified. This is engineering evidence for Craig's hands-on evaluation, not
product acceptance or production readiness. Work started on
`codex/canvas-experiment-002` from Experiment 001 commit `995fb74`, in a separate
UI Lab worktree. Production Lighthouse was not modified.

Verification used Windows, Node 24.13.0, npm 11.8.0 and the ChatGPT in-app browser
at `http://127.0.0.1:5175/`. Screenshots use 1600×1000; a 1280×800 desktop layout
was also inspected.

## What was built

| Sample              |             Runtimes | Visible organization                                        |
| ------------------- | -------------------: | ----------------------------------------------------------- |
| Pair                |              2 Codex | Product Squad; Owner covers leadership                      |
| Squad               |    2 Codex, 1 Claude | Product Squad with a dedicated Reviewer                     |
| Two Squads          |    4 Codex, 3 Claude | Orders, Delivery; one combined Architect + Coordinator Role |
| Smallest Enterprise |    5 Codex, 4 Claude | Orders, Delivery; three filled leadership Roles             |
| Meal-kit company    | 100; all four Agents | Five Squads, three shared groups, full leadership           |

Sample 5 contains 84 Squad Runtimes (19 Storefront, 18 Billing, 19 Orders,
16 Delivery, 12 Support), 13 shared-group Runtimes (7 Architecture and Security,
4 Platform and SRE, 2 Data) and 3 leadership Runtimes. It includes area-specific
Implementation, stage-specific QA, empty Billing QA, Review Pools, a Security
Pool serving all five Squads, and same-Agent checking in Orders.

The shell reuses Experiment 001's palette, library, inspector pattern, native
canvas controls and file envelope. Freeform mode retains its original workflow
objects and separate local save. Structure uses container-to-container lines:
solid orders, long-dashed service requests and dotted guidance. Live adds labeled
recent simulated communication, Runtime states, Pool status totals and Needs
you. Activity advances only through Next snapshot; nothing contacts an Agent.

Properties edits seats, individual Runtimes, Pools, leadership vacancies, acting
designations, shared-group membership and simulated priority. Unsaved replacement
choices are presented in a visible in-app dialog.

## Clarifications applied from Craig's discussion

- Generalists cover scope their function's specialists do not take. Missing
  specializations fall back to the Lead only when no generalist covers them.
- Self-checking is shown only for a Squad with one Runtime in total. Lead/IE
  peers scrutinize each other's consumed work even without dedicated QA/Review.
  Same-Agent and different-Agent peers are distinguished. These labels describe
  potential checking, not evidence of review on a particular work item.
- Sample 3 has one combined Architect + Coordinator Role/Runtime, retaining the
  exact seven-Runtime count.
- Acting Lead designates an existing Implementation Runtime, including an
  individual Pool member, preserving specialization and Pool membership until
  the Owner ends it. Reconnection does not end it. The UI states that an acting
  Lead cannot accept its own work; no acceptance workflow is built.
- Shared groups have a Lead and flat specialist/Pool roster, with a service or
  guidance purpose. They do not inherit the Squad's three lanes.

## Native and custom capability matrix

The official [custom React node guide](https://grafloria.com/learn/react-custom-nodes/)
and [groups guide](https://grafloria.com/learn/groups/) informed the investigation.
Installed package declarations and JavaScript determined the APIs actually used.
No Grafloria upgrade or alternate graph library was necessary.

| Capability                             | Implementation and reason                                                                                          |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Owner, leadership, Squad, shared group | One custom `org-card` node per container/Role; seats, Runtime identities and Pools live in node data               |
| Lanes and Pool seats                   | React content within that card; individual Runtimes do not need graph endpoints                                    |
| Authority and derivation               | Grafloria live model owns data/positions; fallback/checking reads those records, without a second persistent store |
| Edits and undo                         | Native SetNodeDataCommand/history; moving a seat and advancing a snapshot use native batches                       |
| Palette placement                      | Small pointer-capture bridge locates the HTML lane under a drop, then invokes the same data edit as click-to-add   |
| Connections, viewport, minimap         | Native machinery; orthogonal structure and curved communication overlays                                           |
| Overview/detail                        | Semantic zoom at 0.62; native node sizes and label presentation change with zoom                                   |
| Persistence                            | Native serializer inside the versioned Lab envelope; imports validated before replacement                          |

Native nested groups were investigated first. A headless test creates parent and
child groups, collapses the parent, serializes, strictly reloads and expands it,
retaining both groups and the child's parent reference. This establishes a small
engine capability probe, not browser interaction with nested/collapsed contents.

Custom cards keep lanes aligned and Pools compact. All required relationships
terminate at containers, so nested groups/proxy endpoints add no necessary
capability here. The tradeoff is that internal seats use card controls and
Properties rather than independently dragged graph nodes. A zoomed summary is
presentation of the same node, not native group collapse. Collapsed native group
imports remain unsupported.

## Browser interaction evidence

| Required interaction       | Observed result                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| All five samples           | Loaded 2, 3, 7, 9 and 100 Runtimes; overview/detail captured for each                                                      |
| Empty organization/Squad   | Empty retained Owner/vacant leadership with zero Runtimes; created/named Menu Squad/domain and filled its vacant Lead seat |
| Click/drag addition        | Click added seats; dragging Claude into Orders QA changed 9→10 Runtimes and created the QA seat                            |
| Agent and specialization   | Changed IE to Dot/Backend; checking labels updated. Set and cleared a shared specialist's Architecture focus               |
| Mark Lead                  | Marked an individual shared-group Runtime; a second Squad Lead produced a one-line explanation                             |
| Three guards               | Second Squad Lead, Pool as Lead and removing the final Implementation seat were each refused without losing existing seats |
| Pool editing               | Combined two non-Lead seats with total count retained; mixed Agents produced a notice; added/removed a member              |
| Move to shared group       | Delivery Backend Pool moved into Architecture and Security: source 16→13, destination 7→10, total stayed 100               |
| Leadership                 | Vacated Chief architect, observed Covered by Owner, refilled with Dot while retaining the Role                             |
| Outage/promotion/recovery  | Delivery blocked; promoted IE, reconnected permanent Lead, observed acting assignment persist, then explicitly ended it    |
| Pool member as acting Lead | Sample 5 Backend Engineer 1 acted while Backend specialization and three-member Pool were retained                         |
| Structure/Live             | Live rendered three additional message edges; Structure removed them; Next snapshot changed statuses                       |
| Needs you                  | Displayed blocked Lead decisions, vacant leadership and waiting input requests; entries focused affected groups            |
| Save/reload                | Restored nine-Runtime design with permanent Lead offline and acting IE retained                                            |
| V2 export/import           | File chooser reloaded exported organization with identity/acting state intact                                              |
| V1 import                  | Original lab-card rendered its Role without conversion to organizational data; Fit brought imported camera into view       |
| Invalid import             | Unsupported version displayed an error while retaining the visible legacy card                                             |
| Unsaved replacement        | All three choices exercised; Save and continue switched to Pair, then reload restored the saved 100-Runtime design         |
| Viewport/panels            | Overview/detail, zoom and panel controls exercised; focused card settled inside resized canvas; narrower desktop inspected |

The original HTML drag source did not produce reliable Runtime drops during
checks. The final pointer bridge was exercised successfully. Opening Properties
also exposed a framing race with the previous canvas width; a ResizeObserver
reframes after the native host size sync. First-click focus settled correctly in
the final check.

An earlier apparent interruption in the 100-Runtime sample may have been the
native unsaved-work confirmation Craig later noticed. It is recorded as a prompt
interruption, with no established Grafloria rendering failure. The delivered
structure uses the simpler orthogonal router; the interruption does not establish
a failure of the earlier avoidance router.

## Verification, persistence and scale

- `npm ci` succeeded in the new worktree. `npm ls --depth=0` resolved the selected
  versions without missing peers. Dependency pins/lockfile are unchanged.
- `npm test`: **14 pass**, zero skips. Covers sample counts/identity, generalist
  coverage, single/peer checking, empty organization, edit guards, advisory
  departures, acting state, v2/v1 serialization, malformed Runtime data, native
  group probe and existing persistence integrity tests.
- `npm run build`: TypeScript and Vite production build pass.
- Browser: required interactions above exercised; final console returned no
  errors/warnings. Desktop layouts inspected at 1600×1000 and 1280×800.
- Import limits stay **2 MB, 500 nodes, 2,000 links and 100 native groups**. Nested
  fields/arrays are validated and bounded. Organizational departures produce
  notices; malformed structures and unsupported formats are rejected before
  visible work is replaced.
- Scale uses **100 Runtime records in 12 native graph nodes**, 23 structure links
  and no native groups. Live adds three transient edges. A Live export inspected
  in the browser contained all 100 records, 12 nodes, 23 saved links and zero
  transient edges; underlying simulated message records remain available.
- Loading, focus, edits, moving a Pool and advancing a snapshot were usable at
  this scale. One snapshot action plus DOM read took about 279 ms through
  automation. This is not a native rendering/FPS benchmark. A 100-node graph,
  extended soak, event volume and cross-browser behavior remain unproven.
- `npm audit` still reports **five moderate entries**, zero high/critical, from
  the underlying [uuid advisory](https://github.com/advisories/GHSA-w5hq-g745-h8pq)
  propagated through Grafloria. Inspected usage imports v4; the advisory concerns
  v3/v5/v6 buffer handling. No fix/override was introduced.
- Vite retains its large-chunk warning: main ~1.55 MB / 458 KB gzip, separate ELK
  ~1.45 MB / 448 KB gzip. MIT/EPL-2.0 notices remain intact.
- `git diff --check` is clean at delivery. Production Lighthouse still has only
  its pre-existing untracked `docs/reviews/`, `help/` and `poetry.lock`.

Organization and freeform local saves use separate keys. Semantic zoom changes
geometry, not Role/Runtime identity or Pool membership. Camera changes are
outside edit history, as in Experiment 001. Freeform mode was opened with its
original six-card/four-link demo and library; returning restored the saved
100-Runtime organization.

## Findings and questions for evaluation

The Pair reads lightly, but its two empty checking lanes repeat Lead coverage.
Responsibility and independent checking are distinct; the peer label preserves
that distinction. Agent diversity remains a suggestion, not proof of independent
evidence. Pools keep the larger samples compact. A temporary designation on an
individual Runtime preserves its specialist context more clearly than replacing
its seat during an outage. The lasting notice exposes the Owner's obligation to
end the promotion after recovery. Flat rosters fit shared groups naturally.

At the company overview, 23 structural lines overlap and their labels cannot all
be read at once. Line styles and focused detail help, but this view is denser than
the smaller templates. Needs you currently treats simulated waiting states as
input requests; it does not determine whether each needs the Owner. Priorities
are editable labels, not inherited work records or scheduling.

Points for Craig's hands-on discussion:

1. Keep both empty QA/Review lanes visible in small Squads, or offer a compact
   variant while preserving coverage/peer information?
2. Initially show only one relationship kind or a selected group's neighbors at
   company scale, reducing crossing lines?
3. Which waiting states belong in Needs you, and should blocked Lead decisions
   rank ahead of ordinary input requests?
4. Is the acting designation on a Pool member clear enough without duplicating
   its seat, especially after the permanent Lead reconnects?

Optional request tracing, declared-versus-observed suggestions and priority-aware
Pool queues were not built. Basic queue counts/member editing exist, but no
free-member routing, follow-up affinity, scheduling, automatic promotion or Pool
scaling operates. No real authority, permissions, messaging, backend, Runtime or
workflow execution, blueprint schema or production migration is implemented.
Craig retains hands-on acceptance and merge authority.

## Screenshots

| Sample                 | Structure overview                                           | Structure detail                                         |
| ---------------------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| 1. Pair                | [Overview](screenshots/experiment-002/sample-1-overview.jpg) | [Detail](screenshots/experiment-002/sample-1-detail.jpg) |
| 2. Squad               | [Overview](screenshots/experiment-002/sample-2-overview.jpg) | [Detail](screenshots/experiment-002/sample-2-detail.jpg) |
| 3. Two Squads          | [Overview](screenshots/experiment-002/sample-3-overview.jpg) | [Detail](screenshots/experiment-002/sample-3-detail.jpg) |
| 4. Smallest Enterprise | [Overview](screenshots/experiment-002/sample-4-overview.jpg) | [Detail](screenshots/experiment-002/sample-4-detail.jpg) |
| 5. Meal-kit company    | [Overview](screenshots/experiment-002/sample-5-overview.jpg) | [Detail](screenshots/experiment-002/sample-5-detail.jpg) |

- [Squad card close-up](screenshots/experiment-002/squad-close-up.jpg)
- [Live view with Needs you](screenshots/experiment-002/live-needs-you.jpg)
- [Lead offline before promotion](screenshots/experiment-002/lead-offline.jpg)
- [Acting Lead after promotion](screenshots/experiment-002/acting-lead.jpg)
