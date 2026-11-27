export const modules = [
  {
    id: 'room-plan-intake', title: 'Room Plan Intake', short: 'Read the plan. Check the assumption.',
    text: 'Extract room dimensions, construction details and material callouts. Inspect the exact sheet, revision and location before accepting an input.',
    image: 'hero-plan.webp', alt: 'Illustrative top-down drawing of the Studio 01 recording room', tone: 'matcha',
    details: [
      ['Start with drawings', 'Use the room plan, reflected ceiling plan and finish schedule to establish the room and its source revisions.'],
      ['Inspect the extracted input', 'Review proposed dimensions, finishes and notes beside the marked source. Conflicting fields remain open for the acoustic project lead.'],
      ['Carry the basis forward', 'Send consultant-approved inputs, source references and gaps to Treatment Comparison.'],
    ],
  },
  {
    id: 'treatment-comparison', title: 'Treatment Comparison', short: 'See what changes when the ceiling changes.',
    text: 'Compare predicted reverberation curves for two treatments. Review the assumptions behind each curve and carry a documented correction into the next estimate.',
    image: 'material.webp', alt: 'Oak slats over dark acoustic backing', tone: 'apricot',
    details: [
      ['Compare two assemblies', 'Hold the room dimensions and wall finish fixed while comparing perforated gypsum and timber slats across six frequency bands.'],
      ['Check the installed material', 'At 500 Hz, follow the field observation back to the approved schedule and the installation verification.'],
      ['Record a decision', 'Approve a future input update, dismiss the suggestion or leave it open. The measurement cause remains a separate follow-up.'],
    ],
  },
  {
    id: 'transmission-paths', title: 'Transmission Paths', short: 'Give the engineer a path to investigate.',
    text: 'Group room adjacencies, partition details and junction evidence so an engineer can review plausible direct and flanking routes.',
    image: 'path-map.webp', alt: 'Room-pair plan with direct and possible flanking routes', tone: 'blue',
    details: [
      ['Define the room pair', 'Start with the source and receiving rooms and their shared partition. Identify adjoining ceilings, slabs or services.'],
      ['Trace candidate routes', 'Attach the evidence behind each proposed route. Keep missing construction details visible.'],
      ['Assign an investigation', 'The engineer chooses the method and determines whether a drawing, a detailed model or a field test is needed.'],
    ],
  },
  {
    id: 'acoustic-test-review', title: 'Acoustic Test Review', short: 'Reconcile the reading with the room that was built.',
    text: 'Put the design estimate, approved finish, installed assembly and measured field point side by side for the consultant to review.',
    image: null, tone: 'pink',
    details: [
      ['Match the evidence', 'Check room identity, frequency band, method, field setup and construction revision.'],
      ['Review the difference', 'See the selected estimate against the field measurement and isolate the source that supports a changed input.'],
      ['Close or carry forward', 'Export the reviewed correction and any unresolved measurement question together.'],
    ],
  },
];

export const useCases = [
  {
    id: 'studios', title: 'Studios', short: 'Follow a ceiling treatment through renovation.',
    text: 'Compare ceiling options for one recording or production room, then pair the selected estimate with the approved schedule, installed assembly and field reading.',
    image: 'studio.webp', alt: 'Recording studio with oak ceiling slats and a grand piano', tone: 'matcha',
    details: [['One room', 'Start with a completed recording room and a clearly defined treatment change.'], ['One decision', 'Inspect the installed backing and decide whether the next estimate should use a revised material input.'], ['Evidence to bring', 'Drawing revision, approved schedule, installation verification and matched room test.']],
  },
  {
    id: 'offices', title: 'Offices', short: 'Trace a treatment revision and an isolation question.',
    text: 'Review a meeting-room finish change. Keep the room treatment decision and any partition or duct-junction investigation distinct.',
    image: 'office.webp', alt: 'Glazed contemporary meeting room with a timber acoustic ceiling', tone: 'blue',
    details: [['Room treatment', 'Compare the meeting-room finish before and after the revision using project-specific targets.'], ['Sound isolation', 'Gather the room-pair plan and junction evidence the engineer needs for a separate investigation.'], ['Evidence to bring', 'Finish schedule, room pair details and the appropriate field tests for each question.']],
  },
  {
    id: 'campuses', title: 'Campuses', short: 'Compare like-for-like rooms across a program.',
    text: 'Group comparable teaching rooms by type and renovation phase. Flag which ones have sufficient installed-material and field evidence.',
    image: 'campus.webp', alt: 'Teaching room with acoustical wood ceiling panels in a campus building', tone: 'pink',
    details: [['Comparable cohort', 'Select teaching rooms with sufficiently similar use, geometry and test conditions.'], ['Record coverage', 'Match finish revisions and room test documents by phase. Keep incomplete rooms visible in the cohort.'], ['Evidence to bring', 'Comparable room drawings, approved schedules and matched field reports with owner authorization.']],
  },
];

export const faq = [
  ['Can I try the workflow?', 'Yes. The public walkthrough uses fictional records and lets you review evidence, record a local decision and download an example record.'],
  ['What should we bring to a paid evaluation?', 'Room drawings, approved specifications and matched post-installation field measurements. Installation verification helps confirm what was built.'],
  ['Does this fit with existing acoustic tools?', 'The proposed evaluation starts with your current workflow as the baseline. Agree any data format or integration requirements during discovery.'],
  ['Who signs off on design advice?', 'Your acoustic consultants choose engineering methods, confirm field measurements and approve design advice.'],
  ['What does it cost?', 'The paid Treatment Comparison evaluation is quoted separately. The proposed annual consultancy license is a $30,000 hypothesis with scope by active projects.'],
];

export const steps = [
  { title: 'Read the drawing', summary: 'The reflected ceiling plan identifies a timber-slat ceiling. The backing depth is unspecified in the drawing, so the first estimate records 25 mm as an assumption.', image: 'hero-plan.webp', alt: 'Studio 01 studio floor plan', tone: 'matcha', note: 'Plan A-301 · Rev C', value: '25 mm', valueLabel: 'Original assumed backing' },
  { title: 'Check the installed assembly', summary: 'The approved finish schedule and installer record both show 50 mm backing. Together they support revising the material input for a future estimate.', image: 'material.webp', alt: 'Cross-section of a timber and charcoal backing specimen', tone: 'apricot', note: 'Schedule C-02 · Rev D', value: '50 mm', valueLabel: 'Verified installed backing' },
  { title: 'Review the field result', summary: 'At 500 Hz, the field point is 0.43 s against the 0.36 s estimate. The reviewer can update the backing input and leave the measurement cause open.', image: null, tone: 'blue', note: 'Field report · 24 Sep 2026', value: '+0.07 s', valueLabel: 'Measured minus predicted' },
];

export const media = (file) => '/media/' + file;
