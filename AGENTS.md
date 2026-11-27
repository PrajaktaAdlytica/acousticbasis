# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## AcousticBasis art direction

Use the selected Acoustic Atlas mockup in the planning handoff as the layout and palette source. Preserve the room plan hero, olive type, asymmetric pastel evidence cards and clean instrument surfaces. The Heron AI recording provides motion timing and layering. Apply the drafting sweep, held plan and staged detail reveals to original AcousticBasis visuals and copy. Treat src/case.json as the fictional Studio 01 evidence source. Keep workbench actions user controlled and preserve a complete reduced-motion state.

Use the uploaded recording's held drawing sequence for the homepage evidence chapter. The plan renders before its callouts, then shares the frame with supporting notes. Treat the footer as a ruled drawing sheet and carry a consistent thin sketch icon set through navigation, actions and evidence cards.

Use the approved room-section identity for shared branding. The icon shows the adjoining hall and booth with sage roof planes and clay lining. Use the SVG lockup in the shared site shell, the light or reversed mark on the corresponding surface and the matching favicon in metadata. The outlined footer signature uses the selected wordmark.
