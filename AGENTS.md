# Lighthouse UI Lab

This independent browser-only UI sandbox explores the future Lighthouse experience.
Production Lighthouse is separate. Do not import its frontend, Agent Registry, services,
credentials, or governance machinery. Read [README.md](README.md) and the checked
[experiment findings](docs/experiment-001.md) before changing the canvas.

- Keep experiments small, understandable, and directly playable by Craig. Hands-on
  evaluation is the finish line; compilation alone does not prove interaction.
- React, TypeScript, Vite, Tailwind, Lucide, and Grafloria are the selected stack.
  Pin directly consumed Grafloria packages and preserve `package-lock.json`.
  Verify actual package declarations/source before using APIs. Do not substitute
  another graph library without Craig's authorization.
- The Grafloria live model owns the graph. React reads projections; application
  properties live in node data. Keep vendor integration inside `src/canvas/`.
  Do not add a second graph engine, state framework, or elaborate adapter hierarchy.
- Objects, groups, and connections are visual experiments. They do not establish
  authority, permissions, real organization membership, messages, or execution.
- No backend, Docker, Tauri, authentication, live Runtimes, cloud sync, or production
  migration. Browser LocalStorage and versioned JSON are sufficient here.
- Validate an import and construct a detached model before replacing visible work.
  Never inspect real credentials during verification.
- Preserve third-party notices, including Grafloria's vendored EPL-2.0 ELK code.
  Run `node tools/write-notices.mjs` when runtime dependency versions change.
- Run `npm test`, `npm run build`, and `git diff --check`. Exercise changed graphical
  interactions in a browser and state exactly what was verified or deferred.
- Keep work on a `codex/` feature branch. Craig retains acceptance and merge authority.
  Do not change or create PRs in production Lighthouse for this experiment.
