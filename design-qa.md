# AcousticBasis design and interaction QA

## Reference and comparison

- The selected visual target is Acoustic Atlas option 3 at 1024 × 1536. The homepage retains its limestone and olive typography, Studio 01 plan, powder-blue room-pair card, matcha ceiling detail, and peach material specimen. The original 1440 px build comparisons record those visual proportions. [Hero comparison](qa/hero-comparison.jpg) · [Evidence card comparison](qa/evidence-cards-comparison.jpg)
- The revision uses the uploaded 65-second recording as the motion target. At approximately 22–29 seconds, centered copy clears, plan geometry builds in place, callouts land and the right-column notes enter. At 32–39 seconds, illustrated evidence and notes alternate across a common datum. The outlined wordmark responds to the pointer around 45–51 seconds.
- The current scene frames are 663 × 805 CSS px at browser density. [Opening title](qa/scene-01-title.jpg) · [Centered linework](qa/scene-02-drawing.jpg) · [Annotated plan](qa/scene-03-annotations.jpg) · [Installed assembly](qa/scene-04-assembly.jpg) · [Field result](qa/scene-05-field.jpg)
- [1440 px footer pointer state](qa/footer-hover.jpg) · [390 px home](qa/home-390.jpg) · [1440 px reviewed case](qa/AcousticBasis-Workbench-1440.jpg) · [390 px reviewed case](qa/AcousticBasis-Workbench-390.jpg)

## Findings and fixes

- **P1 · Preview-width trigger.** The previous scene required 1024 px of width and the live Codex pane measured 663 px. The immersive mode now operates at 600 px and above with a fine pointer. In the actual pane the pinned stage stayed at 62 px from the top as the illustration went from centered to left-aligned. Ordinary scrolling resumed beyond the end.
- **P1 · Scene organization.** The previous implementation translated a row of finished slides. The revised scene uses a continuous GSAP timeline and Lenis scroll position. It progresses through a clean title, a separately traced plan with no markers, then a source note and individual callouts. The chapter buttons activate the settled drawing, material and chart states. Alternating source and reviewer illustrations below continue the same visual logic while the page scrolls vertically.
- **P2 · Drafting treatments and hover.** Light outline icons and a registration rule now connect the logo, header, links, buttons and relevant cards. Keyboard focus moved the first navigation label by one line. Pointer hover traced the card border and scaled its image to 1.035. The redesigned footer uses ruled navigation cells and outlined lettering. Pointer coordinates drove the olive fill, which reached full opacity under the pointer.
- **P2 · Hidden chart resize.** The initial test emitted Recharts zero-size warnings during the responsive switch. Chart rendering now observes the actual plot and mounts only at positive dimensions. The repeated 390 to 1440 px change rendered both plot states and produced no new console warnings or errors.

## Responsive and behavioral checks

- The width at 390 px matched the document width. Mobile navigation showed its illustrated links and closed via Escape. The three chapter headings were visible in reading order.
- With Reduce motion selected at 1440 px, the pinned scene count was zero, all three captions were visible, and the footer ink effect was hidden.
- The reviewer could select the installation record and approve the future input by keyboard. Both saved workbench widths show the approved decision and the separate unresolved measurement.
- The existing fictional record, option names, source labels and time values remain aligned with the demo fixture. Phosphor outline icons and project-owned raster artwork maintain the previously selected visual language.
- The production build and all four hosting tests passed. The workbench and intake remain browser-local simulations.

## Hero entrance revision

- The hero was captured at the 663 × 805 CSS px Codex viewport in six stages. [Survey datum](qa/hero-01-datum.jpg) · [Perimeter](qa/hero-02-wall.jpg) · [Headline](qa/hero-03-headline.jpg) · [Treatment](qa/hero-04-treatment.jpg) · [Contour wash](qa/hero-05-contours.jpg) · [500 Hz label](qa/hero-06-complete.jpg).
- The intro uses original paths defined against the Studio 01 floor plan. It was replayed in real time and compared with the reference recording's order of construction and visual handoff. The datum, walls and treatment strokes appear at different times. The contours and marker arrive after the plan has become legible.
- The compact desktop composition keeps the entire figure in the actual Codex pane. At 320, 390, 663, 768, and 1440 CSS px the page and headline lines fit without horizontal overflow. The 390 px replay reached its settled frame in under 1.7 seconds.
- Four headline masks started at zero opacity and reached their full settled positions. A replay left the primary CTA usable and it opened the fictional workbench mid-animation. Reduced motion showed the complete illustration, headline and measurement marker, with the replay control hidden. Browser console showed no warnings or errors in the checked flow.
- Build and all four hosting tests passed after the final adjustment.

## Product navigation and sign-in

- In the actual 663 px Codex pane, open navigation, then Platform. All four module URLs are visible in the dropdown. Treatment Comparison opened in that pane. All four module pages were also reached individually from the desktop dropdown.
- Down Arrow opens the group from its trigger and moves focus to the first entry. Escape closes the group and returns focus to its trigger. Pricing and Sign in remain separate routes.
- The sign-in screen was checked at 1440 and 390 CSS px. An invalid email was rejected by native validation. A valid example address showed the preview confirmation and the demo-workspace link led to the fictional workbench. The form uses browser-local state. [Sign-in capture](qa/sign-in.jpg)
- Build and all four hosting tests passed. No console warnings or errors appeared in the checked browser flows.

## Approved room-section identity and final QA

- The attached logo proof matched the room-section artwork. The full lockup now appears in the shared header and footer. The footer animation uses the same wordmark. Sign-in uses the primary mark and the dark demo workbench uses the reversed mark.
- The first browser pass found zero clearance between the logo and the desktop navigation at 901 px. The compact menu now starts at 960 px, and the header has explicit spacing. The revised header passed at 320, 390, 663, 768, 900, 901, 960, 961, 1024 and 1440 px.
- The 390 px footer capture showed a clipped module link and a very thin signature outline. Link labels now wrap without clipping. Small screens show the solid lettering.
- Chromium loaded all 27 intended routes at both 1440 and 390 px. The pass checked internal destinations, header clearance, favicon files, keyboard and touch navigation, hero replay, the evidence chapters, the footer pointer effect and reduced motion.
- Sign-in reached the fictional workspace. Studio 01 exported its approved input and the open measurement question. Studio 02 kept its incomplete evidence open. The pilot, feedback and contact forms displayed their browser-local confirmation.
- The production build and all four hosting tests passed. The final browser pass recorded no warnings, runtime errors or failed requests.
- Sign-in and form delivery are prototype simulations. Production account access, form delivery and analytics are launch work.

[Homepage](qa/room-section/homepage-1440.jpg) · [Footer](qa/room-section/footer-1440.jpg) · [Mobile sign-in](qa/room-section/sign-in-390.jpg) · [Reviewed workbench at 1440 px](qa/room-section/workbench-1440.jpg) · [Reviewed workbench at 390 px](qa/room-section/workbench-390.jpg)
