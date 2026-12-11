# Lighthouse UI Lab

This independent browser-only UI sandbox explores the future Lighthouse experience.
Production Lighthouse is separate. Do not import its frontend, Agent Registry, services,
credentials, or governance machinery. Read [README.md](README.md) and the checked
[Experiment 001 findings](docs/experiment-001.md) and
[Experiment 002 findings](docs/experiment-002.md) before changing the canvas.

- Keep experiments small, understandable, and directly playable by Craig. Hands-on
  evaluation is the finish line; compilation alone does not prove interaction.
- React, TypeScript, Vite, Tailwind, Lucide, and Grafloria are the selected stack.
  Pin directly consumed Grafloria packages and preserve `package-lock.json`.
  Verify actual package declarations/source before using APIs. Do not substitute
  another graph library without Craig's authorization.
- The Grafloria live model owns the graph. React reads projections; application
  properties live in node data. Keep vendor integration inside `src/canvas/`.
  Do not add a second graph engine, state framework, or elaborate adapter hierarchy.
- Engineering Squads now carry simulated meaning: domain ownership, a Lead,
  Implementation/QA/Review functions, seats, Pools, specialization, fallback and
  checking independence. Cross-squad groups have a flat service/guidance roster.
  Visual placement, declared relationships and simulated messages stay separate.
  Nothing establishes real authority, permissions, organization membership,
  messaging or execution.
- Generalists cover scope not covered by their function's specialists. Only a
  one-Runtime Squad is self-checking; several Runtimes can scrutinize one another,
  including Lead/Implementation peers. Agent diversity remains advisory.
- Acting Lead identifies an existing individual Implementation Runtime, including
  a Pool member, retaining its specialization/seat until the Owner ends it.
- Block only a second Squad Lead, a Pool as Lead, and removing the last Squad
  Implementation seat. Other organizational departures are editable notices.
- Preserve the original freeform workflow objects. Organizations export format
  v2; v1 files must remain readable. Keep separate local save keys. Overview is
  semantic zoom, not native group collapse.
- No backend, Docker, Tauri, authentication, live Runtimes, cloud sync, or production
  migration. Browser LocalStorage and versioned JSON are sufficient here.
- Validate an import and construct a detached model before replacing visible work.
  Never inspect real credentials during verification.
- Preserve third-party notices, including Grafloria's vendored EPL-2.0 ELK code.
  Run `node tools/write-notices.mjs` when runtime dependency versions change.
- Run `npm test`, `npm run build`, and `git diff --check`. Exercise changed graphical
  interactions in a browser and state exactly what was verified or deferred.
- Start `codex/` feature branches from `development` and target Pull Requests to
  `development`, the permanent Experiment 002 baseline, unless Craig directs
  otherwise. Keep `codex/canvas-experiment-001` as an unchanged historical branch.
  Craig retains acceptance and merge authority.
  Do not change or create PRs in production Lighthouse for this experiment.
