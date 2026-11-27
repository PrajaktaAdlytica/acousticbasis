# AcousticBasis visual directions and scroll storyboard

**Art direction for the marketing site and public Studio 01 walkthrough**

Every chapter gives the reader an object to inspect. A plan reveals where the assumption came from. A section shows what changed in the assembly. A chart shows where the prediction and field reading differ. A reviewer card records what happens next. Use the same room, ceiling and source identifiers throughout so the story can change format without losing continuity.

## Three ways into the story

The still studies were generated with ImageGen and appear in this order. [The Case Opens](visual-directions/01-The-Case-Opens.png) · [Studio in Section](visual-directions/02-Studio-in-Section.png) · [Acoustic Atlas](visual-directions/03-Acoustic-Atlas.png)

| Direction | Hero and graphic system | Scroll payoff | Trade-off |
| --- | --- | --- | --- |
| **The Case Opens** | Limestone editorial page with a large, axial studio photograph. Translucent drawing overlays, slim material labels, quiet matcha surfaces and a crisp white workbench. | The first scroll aligns the photograph with its reflected ceiling plan. The visitor follows that plan into a three-panel evidence rail, then lands in an interactive comparison. | The room photo and workbench need the same geometry to make the handoff convincing. Best fit for the paid-pilot narrative. |
| **Studio in Section** | Deep olive stage with a museum-lit cutaway of a recording room. Oak, felt and plaster stay tactile. Exploded assembly plates and specimen cards turn the model into a material library. | A shallow camera move ends at the ceiling. The backing pulls out into an exploded assembly, then the detail resolves into two rooms and their candidate sound paths. | Most cinematic architectural entry. Requires an original room model or a carefully art-directed rendered sequence. Use still keyframes on mobile. |
| **Acoustic Atlas** | Light matcha technical atlas anchored by a room plan. Powder-blue path diagrams, graphite linework, a prominent numbered frequency marker and an asymmetric evidence grid. | A room outline resolves into finish zones. Downstream, the same geometry becomes a room-pair diagram and a source-linked 500 Hz comparison. | Most distinctive map language. Contours must be marked illustrative, with the one fictional field reading presented as a point and value. |

**Hero keyframes.** In The Case Opens, start with the wide photo, bring a vellum ceiling plan up from the bottom edge, then align one detail line with the real ceiling. Hold on that line long enough to read the callout. In Studio in Section, hold the full-room cutaway, make one shallow camera move, then lower the exploded layers in order to expose the backing. In Acoustic Atlas, reveal the room boundary, shade the finish zones, then bring the 500 Hz marker and its label in from opposite edges. Each sequence ends at a source-linked artifact and works as three still frames on mobile.

## Shared visual language

**Material palette.** Limestone is the default canvas. Matcha gives intake and reviewed inputs a recurring visual home. Use blue for spatial evidence, pink for source excerpts, apricot for materials and dusty red for unresolved items. Dark olive creates depth in the case chapter, sign-in and final CTA. Each status has a readable label and an icon or line treatment.

| Color | Hex | Role |
| --- | --- | --- |
| Limestone | #F7F5ED | Base canvas, CTA text on deep olive, open space around imagery |
| Matcha | #DFE9CB | Intake, reviewed input, light chapter changes |
| Powder blue | #DCE8F4 | Plans, candidate path maps, spatial context |
| Pastel pink | #F1DCE2 | Source page excerpts and review or feedback surfaces |
| Apricot | #F6DFCE | Construction layers, material tags and swatches |
| Dusty red | #E9C2BE | Incomplete record or outstanding verification |
| Graphite olive | #263122 | Text, technical linework and dark hero ground |
| Deep olive | #35432D | Primary actions and footer |

Graphite olive text on the proposed light surfaces ranges from 8.4:1 to 12.5:1. Limestone on the deep olive action color is 9.7:1. Check the final photo overlays, controls, focus styles and chart marks separately.

**Typography and grid.** Instrument Serif for large editorial headings and Geist for paragraphs, actions and interface labels. Set dimensions and band values in Geist with tabular numerals. Start around 76–88 px display type on a 1440 px canvas and 42–52 px on mobile. Keep technical labels large enough to scan independently of their section heading. At 1440 px, use a 12-column grid with roughly 72 px side margins. Alternate a dominant image or map with a smaller counterweight. Let the largest visual in each chapter set the pace.

**Cards with a job.** Use a plate for a room or assembly, a narrow card for a source excerpt, a split card for option A/B, a flat row for a reviewer action and a summary card for a pilot requirement. The four module cards get four different visuals. Show the minimum copy needed to interpret each. On hover or focus, a material crop can grow 2–3%, an outline can darken and an arrow can move 3–4 px. Important labels and actions remain visible on touch.

**Maps and figures.** Use floor plans for room geometry, sections for construction and room-pair diagrams for candidate paths. Draw the direct route as a solid line and each possible flanking route as a dashed line with a named endpoint. Give the two predictions separate stroke styles and the field reading a distinct marker labeled 500 Hz. Pair the chart with a value table. A diagram legend or caption identifies simulated geometry and readings.

## Homepage storyboard

| Chapter | Visual that explains the copy | Entry and settled state |
| --- | --- | --- |
| **Hero** | Studio portrait, architectural cutaway or room plan. Same Studio 01 caption and separate demo and pilot actions in each direction. | A 450–650 ms mask opens the hero image. The headline can rise by one line height within its own mask. Primary actions are readable and available from first paint. A light scroll handoff connects the hero to the drawing below. |
| **Problem** | Superseded drawing and approved finish schedule with different backing notes. A shared detail marker identifies exactly where to look. | The drawing enters from the left. The newer record enters from the right. The two align at the disputed field and come to rest for reading. |
| **Proposed AI workflow** | A marked plan crop, a proposed dimension or finish field, and a named reviewer card. | The crop is uncovered upward. A guide line connects the printed callout to the extracted field. The reviewer status settles underneath the field. |
| **Product suite** | Blueprint plate for Room Plan Intake, paired material samples for Treatment Comparison, room-pair map for Transmission Paths, and a dated field-report trace for Acoustic Test Review. | Use a two-row stagger, roughly 70–110 ms per item. The row enters along the image’s natural edge. Focus and hover emphasize the artifact without shifting the rest of the grid. |
| **Treatment Comparison** | Three plates on one horizontal baseline with plan, verified backing and field point. Beside the final plate, pin the 25 mm vs 50 mm input comparison and the 500 Hz observation. | On wide screens one GSAP-pinned rail maps a short vertical scroll to three horizontal states. Each state visibly settles on an artifact and caption. Chapter links and **Skip to the workbench** are available. |
| **Dashboard and reviewer** | Case queue, comparison chart, source panel and decision entry. The verified input update and open measurement question each have a distinct row. | Dashboard enters upward with a slight crop reveal. User input opens the source from the right. Approval draws attention to one new history row. The open item remains stationary and legible. |
| **Use cases** | Studio timber ceiling, glazed office with partition detail, and repeated teaching-room plan. Three cards answer three distinct buyer questions. | Large images reveal upward in sequence. Use an optional native horizontal rail with previous and next controls at compact widths, or stack the cards. |
| **Reviews and feedback** | Annotated export with one source highlight and visible prompts for practitioner feedback. | The annotation enters from the right and becomes a fixed underline. Prompt interaction is immediate. Verified reviews can be introduced when permission and attributable evidence exist. |
| **Pilot and pricing** | A scope sheet shows records, reviewer, permission status and quote terms. A separate annual-license card makes the $30,000 hypothesis visible. | Scope sheet rises first. Prerequisite lines appear in order. Price and CTA remain visible without completing the sequence. |
| **About, trust and FAQ** | Small architectural drawing-table still, permission diagram and three roles for budget, data and technical review. | Draw a single guide between each role and its responsibility. Each FAQ expands on user input and stays in reading order. |
| **Final CTA and footer** | Deep olive background with a thin timber-and-felt material panorama and the two buyer actions. | The material strip wipes down to reveal the grain. Footer links and actions are available as soon as they enter the viewport. |

## Inner-page hero cues

- **Platform and Room Plan Intake** use a layered evidence plate and a dimensioned ceiling plan, respectively. The first reveals the four handoffs. The second animates one source callout into an extracted field.
- **Treatment Comparison** has real-looking material pairs, chart, visible source and explicit reviewer decision. **Transmission Paths** opens on two rooms and a partition section. **Acoustic Test Review** opens on a field-report excerpt with the 500 Hz marker aligned to the chart.
- **Studios, Offices and Campuses** each use their own environment and scale. A single room drives Studios, a room pair drives Offices, and a room cohort drives Campuses.
- **Pricing, Pilot, Feedback, Trust and Resources** each use one relevant document. The signed-scope preview, consent and permissions, annotated decision, role matrix and example export all explain a different task. **Contact and Sign in** use a slim product crop alongside quiet forms. Keep legal and reading pages typographic.
- **Demo** transitions from presentation into the actual case UI. The chart, source drawer, keyboard focus, decision and export are controlled by the visitor.

## Lenis and GSAP motion rules

- Give Lenis and GSAP one animation clock. Let GSAP’s ticker drive Lenis, and use Lenis scroll events to update ScrollTrigger as in the publisher integration. Preserve native scrolling, anchor navigation and browser history. Put workbench drawers and native rails outside Lenis smoothing. [Lenis integration](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger)
- Trigger short entrance animations once when the element enters roughly the bottom quarter of the viewport. Bring lateral elements in 20–36 px, vertical elements in 12–24 px and keep entrances around 320–560 ms. Use upward reveals for conclusions, opposing horizontal reveals for comparisons and downward masks for sectional layers. Keep body paragraphs readable throughout.
- Hold one desktop evidence rail for approximately 1.6–2.2 viewport heights. Provide direct navigation to the three beats. Release back into normal vertical scrolling before forms or workbench controls. Recalculate positions after fonts and measured media are ready and clean up triggers on route exit. [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- Use native touch scrolling with the three evidence plates in vertical order on mobile. For reduced motion, turn off smoothing, pinning, scrub and entrance transforms. Keep the complete still story, CTAs, workbench state and source links. Provide pause and poster behavior for continuous media. [GSAP media queries](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/)
- Aim for ≤130 KB for the mobile hero poster. Defer optional film, 3D or detailed chart assets until needed. Animate transforms and masks, then leave the final frame readable. Check at 1440 px and 390 px, on touch and keyboard, with reduced motion and with scripts or heavy media unavailable.

The generated studies are still compositions. The storyboard specifies how those frames connect on scroll. Some generated figures show absorption or insulation units and placeholder dimensions. Use the fictional Studio 01 record for production content. Its primary chart is reverberation time in seconds, with two predicted curves and one field point. At 500 Hz, the selected Option B prediction is 0.36 s and the measured point is 0.43 s. The reviewer approves a future input of 50 mm backing in place of the original 25 mm assumption and leaves the measurement cause open. Match all source labels, dates and geometry to the [Studio 01 sample export](AcousticBasis-Studio-01-Sample-Export.json) and [demo specification](03-AcousticBasis-Demo-and-Pilot-Specification.md).

## ImageGen prompts

The generation canvas is a 1024 × 1536 concept image. The nominal website composition targets 1440 px.

### The Case Opens

```text
Use case: ui-mockup. Asset type: one original, production-quality desktop SaaS marketing website visual direction, named The Case Opens. Nominal 1440px wide, one tall portrait screenshot of the first 2.2 browser viewports, straight on and edge to edge, original interface, no device bezel or presentation board. Date anchor 27 November 2026, data fictional. AcousticBasis is a research-stage building acoustics consultancy platform. Main story: studio photo becomes drawing evidence and a consultant's treatment comparison. Show ONE consistent design and a cinematic before-to-after sequence down the screenshot, not multiple alternate concepts.

Top 47%: ivory limestone screenshot with small custom floor-section mark and AcousticBasis wordmark in the header, restrained links Platform, Use cases, Pricing and dark olive action Request a paid evaluation. Huge editorial Instrument Serif-like black heading EXACTLY "Compare acoustic designs against what was measured after installation." Keep the type crisp, generous, naturally wrapped. Under it a narrow simple button "Explore the fictional case". Architecture photography fills much of the right and lower hero: a real-looking recording studio photographed axially, light oak slatted acoustic ceiling, grey-green felt, warm off-white plaster, flat muted sunlight, fine detail, minimal furnishings. Show the studio in a large rectangle, partially crossed by a semi-transparent vellum plan at the lower edge with fine precise dark-green drafting marks. A tiny caption "Studio 01" and "DEMO · SIMULATED DATA". Realistic photography, exquisite broad highlights and clean edges.

Middle 25%: warm matcha paper, editorial heading "A drawing revision changes the estimate." Left a huge crop of a reflected ceiling plan fading into a translucent material photo; right an asymmetric column of two differently sized, well-spaced evidence cards, one powder blue drawing revision, one pale peach approved backing spec, sparse labels, a delicate trace linking them to the highlighted ceiling. At bottom: a real-looking white comparison window flanked by blush and muted terracotta placeholders for an open measurement question and a reviewer decision; two solid/dashed thin, legible chart lines, one distinct 500 Hz point, any small technical labels kept minimal. Use dark olive #303D27, warm cream #F7F5ED, matcha #DCE7C8, pastel blue #DCE8F4, blush #F1DCE2, apricot #F6DFCE and dusty rose #E9C2BE in purposeful layers. Use one serif and one calm clean sans. Premium restrained editorial proportion, spatial variation and believable SaaS controls. No brand slogans beyond specified text, no ad logos, no gradient globes, glassmorphism, stock dashboards, repeated equal-size boxes or oversaturated colors. Image should be legible at preview scale.
```

### Studio in Section

```text
Use case: ui-mockup. Asset type: one original premium desktop SaaS marketing homepage direction called Studio in Section, 1440px nominal website width, tall straight-on portrait screenshot first 2.2 browser viewports, one unified website screen, no browser chrome or framing. Date anchor 27 November 2026. AcousticBasis is a built-environment acoustics SaaS concept for consultancies. Product is comparing acoustic treatments and investigating a field measurement, with an independent technical reviewer.

Hero from top edge: elegant reversed white AcousticBasis wordmark and quiet navigation across one immersive deep olive charcoal green stage #262F25. Hero dominant sculpture: photorealistic architectural scale-model cutaway of a single recording studio, large enough to see the layered ceiling, slatted oak, sage acoustic felt, warm plaster, soft gray backing, and a narrow light strip, with a physically plausible geometry. Strong right weighted orthographic three-quarter camera, dramatic soft-volume museum light, close rich material details, a single celadon section line intersecting the back wall. Elegant white editorial serif headline left, exactly "Compare acoustic designs against what was measured after installation." Compact light olive button "Explore the fictional case", second quiet "Request a paid evaluation". Do not use marketing filler. Readability and a striking scale contrast.

Following scroll, dark ground gives way to matcha-paper material library. Stage a blown apart ceiling assembly as a graphic technical plate with multiple horizontal materials, fine guide rules and one physically readable callout "Installed backing". Two wide material/sample cards with airy fields and plausible swatches, one peach, one blush, show comparison of perforated gypsum and timber slats. Below that, start an off-white section with two connected room plans, one direct and one flanking route in clearly distinct line styles, evidence mini-card in powder blue, and single warm dusty-red open item. Contrast between moody hero, daylight paper, and modular tactile evidence. Matcha #DDE8C7, olive #3D4A34, warm cream #F5F2E9, powder blue #DCE9F4, pastel peach #F6DCC8, blush #F1DCE1 and muted red #EAC2BC. Editorial serif plus precision sans. Show an understated "DEMO · SIMULATED DATA" near the fictional scene. Technically believable acoustical assembly and architectural drawing of a fictional room. Refined typography and clean horizontal rules, asymmetrical design proportions. No luminous particles, sci-fi UI, excessive cards, tiny unreadable captions, neon, glossy chrome, or render filling behind headline.
```

### Acoustic Atlas

```text
Use case: ui-mockup. Asset type: one original premium desktop SaaS marketing homepage visual direction called Acoustic Atlas, nominal 1440px wide, tall straight-on portrait screenshot covering the first 2.2 browser viewports, edge to edge, single coherent webpage, no browser chrome or presentation board. Current date anchor 27 November 2026, synthetic data. Brand AcousticBasis is a building acoustics consultancy evidence platform. Artistic concept: a premium specimen atlas for room evidence where maps are architectural, the motion story goes from plan to path to measured record, and data and source scope are precise.

Hero top: confident light editorial design, saturated dark olive ink on matcha-tinted ivory and white. Small tasteful wordmark AcousticBasis, clear nav with Platform, Use cases, Pricing, dark olive Request a paid evaluation. Left side a big editorial serif title exactly "Compare acoustic designs against what was measured after installation." One compact CTA "Explore the fictional case". Right side a grand top-down recording studio floor plan, finely delineated acoustic treatment zones and quiet celadon-to-powder-blue contour-like registration arcs strictly inside the room boundary. Include one dark labeled dot "500 Hz" as a chapter cue, small label "Studio 01", and discreet "DEMO · SIMULATED DATA". Use architectural scale markings only if crisp. Use attractive layered graphic shapes in muted colors and very sophisticated information design. No photograph in the hero.

Scroll into the next section: section heading "From room plan to field test" with a large asymmetric card rhythm. One wide powder blue room-pair map with explicit straight and dashed lines for direct or possible flanking evidence; one narrow matcha card for the drawn ceiling assumption; one apricot material sample card with a close-up photorealistic timber/felt cross section; one pale pink source excerpt; one muted red open measure card with icon and text. Bottom begins a white comparative chart panel with two labeled fine lines and one selected frequency point next to a clipped plan thumbnail. Organize elements with spacious offset and strong optical alignment. A palette of limestone #F6F3E9, olive #303B2A, matcha #DFE9C9, palest pink #F2DDE4, pastel blue #DDE9F5, orange #F8E0C8 and faded red #EAC2BE. Serif display and clear sans labels. Premium grown-up design with sophisticated map linework; preserve whitespace. No global geography, fake density, extraneous numbers, decorative badges, rainbow heatmaps, gradient orbs, enormous scattered widgets, filler copy or overdrawn borders.
```
