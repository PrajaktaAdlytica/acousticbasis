# AcousticBasis

A local marketing-site and Treatment Comparison prototype in the Acoustic Atlas visual direction. It uses original architectural illustrations, photo assets and diagrams with fictional case data.

## Run locally

Install the locked dependencies with `npm ci`. Then run `npm run dev -- --host 127.0.0.1 --port 49168` and open the printed address. Use `npm run build && npm run test:sites` to verify the packaged build.

## Experience

The Studio 01 hero starts with a dimension line, traces the perimeter, door and treatment markings as individual strokes, and reveals each headline line through its own mask. The acoustic contours spread from the field point, then a leader draws to the 500 Hz label. Use the replay icon alongside Studio 01 to watch again. A narrow or touch layout runs the shorter entrance and reduced motion shows the complete plan immediately. Vertical scrolling brings in the evidence cards. In the Studio 01 sequence, a title clears to a centered line drawing. The plan shifts left as drawing callouts and source evidence appear on the right. The next beats bring in the installed backing and field result before the scene releases. Chapter buttons jump to a settled beat. At widths of 600 px and above, mouse and trackpad users can scrub the staged sequence in the Codex pane. On narrower, touch and reduced-motion layouts, the three artifacts follow the normal vertical reading order. The footer uses an outlined wordmark with a pointer-following ink fill.

The public demo at `/demo` includes a source panel, chart, locally recorded reviewer decisions, an incomplete second case and a JSON export. Pilot, feedback and contact forms simulate submission in the browser. The approved Studio 01 fixture lives in `src/case.json`.

Heron AI and the supplied recording informed the order and timing of the architectural reveal and evidence chapters. AcousticBasis uses original assets, copy, controls and layout. [Heron AI](https://heronaiapp.com/)

The Platform dropdown provides direct access to all four modules. Use cases has its own dropdown. Sign in opens a browser-only email-link preview and provides direct access to the fictional workspace.

The approved room-section identity is in `public/brand`. The shared header and footer use the full lockup. Sign-in and the demo use the standalone mark. The footer animation uses outlined and filled versions of the same lettering.

See [design QA](design-qa.md) for the browser comparisons and verified behavior.

## Deploy on Vercel

1. Open [Vercel New Project](https://vercel.com/new) and import `PrajaktaAdlytica/acousticbasis` from GitHub. Grant Vercel access to this repository if prompted.
2. Keep the root directory at the repository root and the framework preset set to **Vite**. The committed `vercel.json` runs `npm ci` and `npm run build`, publishes `dist/client` and supports direct navigation to SPA routes. This prototype uses no environment variables.
3. Click **Deploy**. At the deployment URL, open the homepage and load `/sign-in`, `/demo` and `/platform/treatment-comparison` directly. Confirm that the favicon appears and links work after refresh.

The website is a public concept preview with fictional case records and browser-local sign-in and form flows.

## Project deliverables

The [deliverables folder](deliverables/) contains the approved brand kit, research and planning documents, design studies, prototype archive and QA captures. The runnable website source is at the repository root.
