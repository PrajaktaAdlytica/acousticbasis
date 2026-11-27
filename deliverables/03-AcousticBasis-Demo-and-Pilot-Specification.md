# AcousticBasis demo and paid evaluation specification

**Research-stage concept · 27 November 2026**

The public Treatment Comparison walkthrough takes a visitor from two fictional ceiling options to a reviewable decision about a future estimate. The source drawings and measured values are immutable demo fixtures. The visitor can change the local reviewer state and export it. The proposed paid evaluation uses separately authorized consultancy records and a signed protocol.

## Public walkthrough and workbench

### Entry and simulated account

**Heading** · Review a fictional recording-room renovation.  
**Intro** · Compare two ceiling treatments, check the source for the installed assembly and decide which input belongs in the next estimate.  
**Labels and controls** · CONCEPT PREVIEW · DEMO · SIMULATED DATA · Start Studio 01 · View case queue · View example export. Skip the guided introduction to open the workbench directly.

The simulated consultancy account is **Vellum Junction Acoustics**. **Iona Vale**, acoustic consultancy design director, is the fictional buyer and proposed scope signer. **Mira Rowan**, acoustic project lead, is the named operator and reviewer. The commercial record has data permission **Pending owner authorization**, baseline **Consultancy room model + finish schedule + field report and options memo**, proposed scope **Treatment Comparison retrospective for one recording-room type**, and next action **Confirm scope signer, data owner and reviewer**. The account view holds commercial scoping details. The workbench shows the engineering evidence and review history.

| Queue row | Status and reviewer | Next action |
| --- | --- | --- |
| AB-DEMO-001 · Studio 01 · Recording-room renovation | Needs review · Mira Rowan at launch | Check the approved and installed backing and record the input decision |
| AB-DEMO-002 · Studio 02 · Editing suite refurbishment | Open evidence · Mira Rowan | Request the installation verification and matched field report |
| AB-DEMO-003 · Studio 03 · Voice booth fit-out | Completed archive example · Mira Rowan · 7 Oct 2026 | See a short read-only decision summary in the queue |

Display **CONCEPT PREVIEW** and **DEMO · SIMULATED DATA** in the queue header, every case record and all exports. Each row shows source recency, reviewer, next action and example export state. Filter by All, Needs review, Reviewed and Open evidence. Offer a meaningful empty result and a clear way to reset the filter. The Studio 03 row demonstrates completed status within the queue. Its inline summary reads “Finish schedule and installation evidence matched. Reviewed by Mira Rowan on 7 Oct 2026.”

### Studio 01 evidence

**Room** · 6.4 × 4.8 × 3.0 m. Wall finish held fixed at fabric-faced absorptive panels on designated wall areas. The source library and project performance targets are documented inputs for a future evaluation. Both chart curves and the measurement point below are authored fixtures for the fictional case.

| Series | Assembly | 125 Hz | 250 Hz | 500 Hz | 1 kHz | 2 kHz | 4 kHz |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Option A · Predicted | Perforated gypsum, 25 mm backing | 0.63 | 0.53 | 0.46 | 0.40 | 0.38 | 0.37 |
| Option B · Predicted, selected at design | Timber slats, 25 mm backing assumed in the initial estimate | 0.59 | 0.45 | 0.36 | 0.32 | 0.30 | 0.30 |
| Post-installation · Fictional field point | Installed timber slats, 50 mm backing recorded | — | — | 0.43 | — | — | — |

Units are seconds for illustrative reverberation time. The 500 Hz difference is +0.07 s, measured minus Option B prediction. Only the selected field-band value is shown. Blank bands have no displayed fixture values. Use solid and dashed differentiated traces, a distinct point marker and shape/text labels. Provide a value table and keyboard-selectable 500 Hz callout. Verify that the chart, tooltip, table and export agree.

**Finish selectors.** The guided case opens with the specified fabric-faced wall finish applied to both ceiling options. A separate “Explore finishes” control allows selecting the wall finish and either of the two ceiling treatments in each slot. For an optional alternate wall-finish study, use a separately authored fixture for painted gypsum and present it as a prediction-only illustration. Keep field evidence and reviewer/export actions on the original case inputs, with a clear **Return to recorded case** action. This preserves what the field point actually represents while letting visitors try alternative finishes.

| Source reference | Date or version | Evidence displayed |
| --- | --- | --- |
| AB-01-A301 · Reflected ceiling plan A-301 | Rev C · 14 Aug 2026 · sheet A-301, detail 4 | Timber-slat ceiling reference and room dimensions. Backing depth unspecified in this detail. |
| AB-01-EST · Initial comparison | v1.0 · 17 Aug 2026 · Option B assumptions, line 3 | Option B assumed 25 mm backing. |
| AB-01-SPEC · Approved finish schedule | Rev D · 28 Aug 2026 · row C-02 | Approved 50 mm backing in the timber-slat assembly. |
| AB-01-INST · Installation verification | v1.0 · 18 Sep 2026 · item C-02 | Installer record confirms 50 mm backing for Studio 01. |
| AB-01-FT · Field measurement excerpt | v1.0 · 24 Sep 2026 · row 500 Hz | Fictional post-installation reading of 0.43 s. Complete test setup and repeat-position record remain unavailable. |

**AI-supported suggestion** · The approved schedule and installation record show 50 mm backing. Update the material input for future estimates of the same verified assembly.  
**Open item** · Verify field-test setup and repeat-position data before attributing the 500 Hz difference. The measurement flags the difference, and the schedule and installation record establish the backing change.  
**Assigned reviewer** · Mira Rowan · Acoustic project lead.  
**Reviewed decision** · Approve future input change: use 50 mm for this verified assembly in the next estimate. Keep the measurement-cause question open.  
**Initial export state** · Preview available · No local export yet.  
**After review** · Reviewed input · Open measurement follow-up · Export ready.

### Studio 02 incomplete evidence

| Source or role | Evidence and outcome |
| --- | --- |
| AB-02-A205, room plan A-205 Rev B, 3 Sep 2026 | Plan calls out ceiling treatment CT-03. Installed backing and thickness are unverified. |
| AB-02-SPEC, approved schedule Rev C, 9 Sep 2026 | Schedule records a specified assembly. Evidence from installation is pending. |
| AB-02-TEST, field report request, 5 Oct 2026 | No matched room record has been received in the example. |
| Mira Rowan, acoustic project lead | Next action: request the matched field report and the installation verification for CT-03. |
| Reviewer state and export | Leave case open. Export a clearly labeled record carrying the incomplete status and missing items. |

### Interactions and state

1. **Compare options.** Starting state shows the two options and their common wall finish. Selecting a legend entry highlights its trace, assembly and assumptions. All values remain available via the table.
2. **Inspect 500 Hz.** Activate the marker to show predicted and measured values, the signed schedule, the installer record and the field report. Opening a source shows the excerpt, date/version, location and relation to the suggestion.
3. **Decide locally.** Offer **Approve future input change**, **Dismiss suggestion**, **Leave open** and **Reset example** on the Studio 01 suggestion. An approval updates the reviewer decision and adds an entry to the history. A dismissal records the reviewer’s rationale when provided. The unresolved measurement item stays open after either action. In Studio 02, explain what evidence is needed before an input can be approved and offer **Leave open**. Any local notes remain with the current browser session. Announce important state changes and put focus back on the originating control when a source panel closes.
4. **Export.** Show the record before download. On export, include case status, sources, proposed finding, unresolved gap, reviewer action and timestamp, and the simulation label. If a download fails, preserve the decision and offer retry. The companion JSON is the intended reviewed Studio 01 output. The initial and unresolved equivalents preserve their respective states.
5. **Route to evaluation.** End with **Request a paid evaluation** and **Share practitioner feedback**. Preview data stays isolated from pilot intake.

### Record schema

| Field | Meaning |
| --- | --- |
| schemaVersion, previewLabel, simulationLabel, caseId, organization, room | Version and synthetic case identity |
| comparison | Metric, units, bands, wall baseline, alternatives, material assumptions, predicted values and selected design option |
| fieldReading | Metric, frequency, value, source reference and limitations |
| sources[] | Stable source ID, title, issue date, version, location, excerpt, relation to the claim and fictional-data designation |
| proposedFinding | AI-supported suggestion, anchored source IDs and permitted scope |
| unresolvedGap | Missing evidence, owner, next action and status |
| assignedReviewer | Named fictional reviewer and project role |
| reviewedDecision, decisionHistory[] | State, action, note, actor and timestamp |
| caseStatus, export | Case outcome, open-item state, export format, status and generated time |

**Desktop capture at 1440 px.** Open Studio 01 after the approval action. Show a slim queue, central comparison, source sidebar expanded to the approved schedule and installation evidence, pending measurement evidence, assigned reviewer, decision and export status. Capture the complete record, using an additional detail frame if one viewport cannot keep all labels legible.

**Mobile capture at 390 px.** Keep the case ID, simulation label and reviewer decision in the normal flow. Stack the chart/table, compact evidence list, selected source date/location, unresolved item, decision and export. Use a real browser capture of the same reviewed case. Verify both widths with keyboard, touch and reduced motion. Check both export states against their actual fixture. Capture and real-browser QA begin after implementation.

**Capture caption** · Studio 01 concept preview. The consultant approved the 50 mm backing input for future estimates and left the measurement cause open.  
**Suggested alt text** · Treatment Comparison workbench with two ceiling options, a post-install reading at 500 Hz, the approved backing specification and the reviewer’s open measurement follow-up.

## Paid evaluation and waitlist

**Request form intro** · Tell us which completed room type your team can replay. We’ll use your answers to discuss the scope, access and quote.

| Field or state | Intake details |
| --- | --- |
| Required contact fields | Work email, organization, role, pilot interest and explicit follow-up choice |
| Scope context | Room type, comparable completed room count, active project scope, current models/tools and options memo workflow |
| Decision and access | Budget owner or signer role, named or pending reviewer, records held and permission status Unknown / Need authorization / Authorized for scoping |
| Data prerequisites | Room drawings, approved specifications, matched post-install field measurements, and installation verification when needed |
| Price | First module Treatment Comparison. Paid evaluation quoted separately. Proposed annual license $30,000, scoped by active projects. |
| Consent controls | Choose whether AcousticBasis may reply about this request. Provide a separate optional waitlist or research-update opt-in. Display the eventual privacy link by the controls. |
| Submission states | Labeled fields, inline errors and error summary, submitting, success and retry. Proposed success copy: “Your evaluation request is received. If you chose follow-up, we’ll contact you to discuss scope and permission.” Use after a real submission succeeds. |
| Records | Public intake collects scoping details. Agree an authorized transfer route with the data owner during discovery. |

**Lead qualification.** Record buyer role, relevant room type, baseline workflow, access or path to permission, named or proposed reviewer and credible interest in a paid evaluation. Confirm who signs and who owns renewal. A funded scope, data authorization and named technical review acceptance are distinct milestones.

## Evaluation scorecard

Replay **30 completed rooms of comparable types** from one narrow target cohort. Agree inclusion criteria and comparison metric, field conditions, reviewed material library, matching rules and exclusions before scoring. Freeze original predictions and approved design assumptions before revealing closeout evidence. Retrospective review then compares the buyer’s current process with the proposed workflow using the same matched records. Record missing or incompatible evidence separately.

| Score | Baseline and comparison | Evidence and decision use |
| --- | --- | --- |
| Initial estimate error | Compare initial estimate against matched field readings by room and agreed frequency band. Use pre-agreed absolute error summaries in seconds and preserve signed differences. | Pair each result with metric, room identifier, revision, field condition and eligibility. Treat a post-hoc correction as a separate outcome. |
| Assumption corrections found | Count source-supported, reviewer-accepted corrections by room and type in both workflows. | Record accepted, rejected, duplicated and unresolved suggestions, plus false corrections and missed material changes. |
| Time to issue options memo | Time both workflows from starting the agreed task to an issue-ready options memo, including reviewer time. | Keep scope and artifact acceptance the same and log exceptions. |
| Adverse outcomes and excluded records | Track wrong-source matches, incorrect approvals, unjustified causal attribution, missed discrepancies and missing data. | Named reviewer classifies severity using pre-agreed rules. Sign-off defines stop and escalation conditions. |
| Progression threshold | Baseline, per-metric success threshold, acceptable adverse outcomes and stop rules are agreed in the signed scope. | Record outcome, caveats, action owner and buyer’s decision. Proceed beyond preview only when a budget owner funds the evaluation, a data owner authorizes representative records and a named reviewer accepts the protocol. |

**Signed-scope sequence.** Confirm buyer and data access → agree evaluation scope, quote and baseline → sign scope → obtain records through the agreed route → run the comparison → review result and renewal decision with the buyer. The consultant selects engineering methods, confirms field measurements and approves design advice.

## Acquisition, feedback and event tracking

**Partner route.** Approach acoustics consultancies through construction design and measurement partners. Lead with a short LinkedIn teardown showing the 500 Hz assumption beside the fictional field point. Invite the workflow owner to compare the record with a past case. Explore expansion into consultancies and design software partners if authorized pairs of local materials and measured outcomes prove reusable. Integration feasibility and implementation effort require validation.

**Traffic test.** Use the acoustic consultancy design director as the audience. Variant A leads with “Compare acoustic designs against what was measured after installation.” Variant B offers the annotated Treatment Comparison example and asks where it fits in the buyer’s current workflow. Compare qualified meetings, verified data-permission milestones and paid-evaluation interest. Track spend and consent separately. Use measured claims after an authorized comparison supports them.

| Event | Trigger | Allowed event properties |
| --- | --- | --- |
| offer_view | A module page is viewed | Allowlisted module key, page category and campaign variant |
| demo_start | A visitor opens the guided walkthrough | Entry surface and campaign variant |
| reviewer_interaction | A source opens or a review action occurs | Fixed action category only |
| pilot_cta | A visitor follows the paid-evaluation CTA | Entry surface and campaign variant |
| qualified_request | An intake is marked qualified after review | Aggregate count, fixed route category and campaign variant if permitted |
| example_export | A simulated example export succeeds | Format and entry surface |

Minimize telemetry by using fixed enums. Exclude personal details, contact fields, free text, case records, sources, case IDs, export contents and notes from analytics. Qualification and follow-up information belong in the consented intake record. Verify analytics behavior against the published privacy language before launch.

**Commercial arithmetic.** A $30,000 annual hypothesis implies 34 equivalent annual customers to exceed $1M ARR. Buyer count, pricing, renewal, integration and effort remain assumptions to test. The $100,000 figure is a project quality and commercial ambition from the request. The website’s proposed SaaS price remains the annual hypothesis above.

**Later Notion tracking fields.** Buyer, named operator, integration owner, pilot module, data permission, baseline, success threshold, pilot quote, signed scope, decision, source links and rights, demo URL, screenshot verification and next action.

## Handoff acceptance

The planning package defines four modules, a sample case and second incomplete case, source evidence, pilot ask, baseline, scorecard, form and events. A future browser demo is ready to present when the walkthrough, local review, unresolved state and fictional export work end to end. Before release, verify four distinct module pages, current pricing language, visible reviewer authority, consistent fictional records, original graphics and UI, legible 1440 and 390 px captures, keyboard and touch operation, responsive typography and navigation, reduced motion, form states and privacy behavior.
