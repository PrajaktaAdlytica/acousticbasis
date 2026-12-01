import { useEffect, useRef, useState } from 'react';
import {
  ArrowCounterClockwise, ArrowDown, ArrowRight, ArrowUpRight, Blueprint, BookOpenText, Buildings, CaretDown, CheckCircle, ClipboardText,
  Compass, EnvelopeSimple, FileText, List, MapTrifold, PencilSimple, Ruler, UserCircle, Waveform, X,
} from '@phosphor-icons/react';
import { ChartPreview, EvidenceChart, Status, Workbench } from './Evidence.jsx';
import { faq, media, modules, useCases } from './content.js';
import { InkLabel, ReviewSequence, Sketch, StoryRail, caseIcons, moduleIcons } from './Draft.jsx';
import { useStoryMotion } from './motion.js';

const navGroups = [
  { id: 'platform', label: 'Platform', icon: Blueprint, overview: 'Platform overview', items: modules, icons: moduleIcons },
  { id: 'use-cases', label: 'Use cases', icon: MapTrifold, overview: 'All use cases', items: useCases, icons: caseIcons },
];
const actionIcons = { '/demo': Compass, '/pilot': ClipboardText, '/feedback': PencilSimple, '/resources/evaluation-scorecard': Ruler, '/resources/example-record': BookOpenText };

export function LinkButton({ href, children, variant = 'primary', arrow = false }) {
  return <a className={'button draft-button ' + variant} href={href}><Sketch icon={actionIcons[href] || ArrowUpRight} size={19} /><InkLabel>{children}</InkLabel>{arrow && <ArrowRight aria-hidden="true" size={17} />}</a>;
}

function Brand() {
  return <a className="wordmark" href="/" aria-label="AcousticBasis home"><img src="/brand/logo-primary.svg" alt="" width="782" height="126" /></a>;
}

function Header({ path }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(null);
  const header = useRef(null);
  const toggle = useRef(null);
  const triggers = useRef({});
  const links = useRef({});

  useEffect(() => {
    function closeFromOutside(event) {
      if (header.current?.contains(event.target)) return;
      setActiveGroup(null);
      setMobileOpen(false);
    }
    document.addEventListener('pointerdown', closeFromOutside);
    return () => document.removeEventListener('pointerdown', closeFromOutside);
  }, []);

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (activeGroup) {
      setActiveGroup(null);
      triggers.current[activeGroup]?.focus();
      event.preventDefault();
    } else if (mobileOpen) {
      setMobileOpen(false);
      toggle.current?.focus();
      event.preventDefault();
    }
  }

  function openFromKeyboard(event, id) {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    setActiveGroup(id);
    window.requestAnimationFrame(() => links.current[id]?.focus());
  }

  return <header className="site-header" ref={header} onKeyDown={handleEscape}>
    <div className="wrap header-inner">
      <Brand />
      <div className="mobile-header-actions">
        <a className="mobile-sign-in" href="/sign-in" aria-current={path === '/sign-in' ? 'page' : undefined}><Sketch icon={UserCircle} size={18} /><span>Sign in</span></a>
        <button ref={toggle} type="button" className="mobile-toggle" aria-expanded={mobileOpen} aria-controls="site-navigation" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => { setMobileOpen(!mobileOpen); setActiveGroup(null); }}>{mobileOpen ? <X size={24} /> : <List size={24} />}</button>
      </div>
      <nav id="site-navigation" className={mobileOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation" data-lenis-prevent>
        {navGroups.map((group) => <div key={group.id} className="nav-group" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveGroup((open) => open === group.id ? null : open); }}>
          <button type="button" className="nav-link nav-trigger" ref={(element) => { triggers.current[group.id] = element; }} aria-expanded={activeGroup === group.id} aria-controls={'nav-' + group.id} onClick={() => setActiveGroup(activeGroup === group.id ? null : group.id)} onKeyDown={(event) => openFromKeyboard(event, group.id)}>
            <Sketch icon={group.icon} size={19} /><InkLabel>{group.label}</InkLabel><CaretDown className="nav-caret" size={13} aria-hidden="true" />
          </button>
          <div id={'nav-' + group.id} className="nav-dropdown" hidden={activeGroup !== group.id}>
            {group.items.map((item, index) => {
              const href = '/' + group.id + '/' + item.id;
              return <a key={item.id} className="dropdown-link" href={href} ref={index === 0 ? (element) => { links.current[group.id] = element; } : undefined} aria-current={path === href ? 'page' : undefined}><span className={'dropdown-icon tone-' + item.tone}><Sketch icon={group.icons[index]} size={19} /></span><span><strong>{item.title}</strong><small>{item.short}</small></span><ArrowUpRight className="dropdown-arrow" size={15} aria-hidden="true" /></a>;
            })}
            <a className="dropdown-overview" href={'/' + group.id}><InkLabel>{group.overview}</InkLabel><ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>)}
        <a href="/pricing" className="nav-link" aria-current={path === '/pricing' ? 'page' : undefined}><Sketch icon={Ruler} size={19} /><InkLabel>Pricing</InkLabel></a>
        <a href="/sign-in" className="nav-link desktop-sign-in" aria-current={path === '/sign-in' ? 'page' : undefined}><Sketch icon={UserCircle} size={19} /><InkLabel>Sign in</InkLabel></a>
        <LinkButton href="/pilot">Request a paid evaluation</LinkButton>
      </nav>
    </div>
  </header>;
}

const footerLinks = [
  { title: 'Platform', icon: Blueprint, items: modules.map((module) => [module.title, '/platform/' + module.id]) },
  { title: 'Explore', icon: Compass, items: [['Fictional walkthrough', '/demo'], ['Use cases', '/use-cases'], ['Pricing', '/pricing'], ['Evaluation scorecard', '/resources/evaluation-scorecard']] },
  { title: 'Company', icon: Buildings, items: [['News', '/news'], ['About', '/about'], ['Contact', '/contact'], ['Trust', '/trust'], ['Sign in', '/sign-in']] },
];

function Footer({ motionOff, onToggleMotion }) {
  return <footer className="site-footer atlas-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div className="footer-intro"><Brand /><p>Building acoustics design comparisons.</p><address>V Korytech 1536/8<br />100 00  Praha<br />CZECHIA</address><span className="contact-email" aria-disabled="true">hello@acousticbasis.com</span><a href="/demo" className="draft-link"><Sketch icon={Compass} size={19} /><InkLabel>Explore the fictional case</InkLabel><ArrowUpRight size={16} /></a></div>
        {footerLinks.map(({ title, icon, items }) => <div className="footer-column" key={title}><h2><Sketch icon={icon} size={23} />{title}</h2>{items.map(([label, href]) => <a key={href} href={href} className="draft-link"><span>{label}</span><ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>)}
      </div>
      <div className="footer-plate" data-ink-field aria-hidden="true">
        <div className="footer-signature">
          <picture>
            <source media="(max-width: 720px)" srcSet="/brand/wordmark-primary.svg" />
            <img src="/brand/wordmark-outline.svg" alt="" loading="lazy" />
          </picture>
          <img className="signature-ink" src="/brand/wordmark-primary.svg" alt="" loading="lazy" />
        </div>
        <div className="footer-registration"><span>Studio 01</span><span>Room plan · Rev C</span></div>
      </div>
      <div className="footer-base"><span>© 2026 AcousticBasis</span><button className="motion-preference" type="button" aria-pressed={motionOff} onClick={onToggleMotion}><Sketch icon={Waveform} size={16} /> Reduce motion</button><a href="/resources/sources">Sources</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
    </div>
  </footer>;
}

const heroLines = ['Compare acoustic', 'designs against', 'what was measured', 'after installation.'];

function HomeHero() {
  return <section className="hero" aria-labelledby="home-title">
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <h1 id="home-title" className="headline">{heroLines.map((line, index) => <span className="hero-line" key={line}><span data-hero-line>{line}{index < heroLines.length - 1 && ' '}</span></span>)}</h1>
        <div className="hero-actions"><LinkButton href="/demo" arrow>Explore the fictional case</LinkButton><ul className="hero-key" aria-label="Room plan key"><li><Blueprint size={15} />Room outline</li><li><Waveform size={15} />Illustrative contours</li><li><i className="swatch swatch-point" />Fictional field point</li></ul></div>
        <a className="draft-link hero-story-link" href="#studio-study"><Sketch icon={ArrowDown} size={17} /><InkLabel>See the evidence unfold</InkLabel></a>
      </div>
      <figure className="hero-plan" data-hero-plan>
        <figcaption>
          <span>Studio 01</span>
          <span className="hero-figure-meta"><span className="technical">DEMO · SIMULATED DATA</span><button type="button" data-hero-replay aria-label="Replay the drawing" title="Replay the drawing"><Sketch icon={ArrowCounterClockwise} size={18} /></button></span>
        </figcaption>
        <div className="hero-frame">
          <canvas className="hero-drawing" data-hero-drawing aria-hidden="true" />
          <img className="hero-art" src={media('hero-plan.webp')} srcSet={media('hero-plan-small.webp') + ' 860w, ' + media('hero-plan.webp') + ' 1448w'} sizes="(max-width: 720px) 94vw, 53vw" alt="Illustrative recording-studio floor plan, with graphite walls and pale blue and green contours representing a room study." width="1448" height="1086" fetchPriority="high" />
          <a className="hero-marker" aria-label="Inspect the fictional 500 Hz field point" href="/demo"><span className="hero-point" aria-hidden="true" /><span className="hero-leader" aria-hidden="true" /><span className="hero-field-label">500 Hz</span></a>
        </div>
      </figure>
    </div>
  </section>;
}

function SectionLead({ heading, children, direction = 'up' }) {
  return <div className="section-lead" data-reveal={direction}><h2>{heading}</h2>{children && <p>{children}</p>}</div>;
}

function EvidenceGrid() {
  return <section className="wrap evidence-home" aria-labelledby="plan-to-test">
    <div className="section-lead" data-reveal="up"><h2 id="plan-to-test">From room plan to field test</h2>
      <p>Room designs change. Keep the approved assembly, installed material and field reading connected to the estimate your team originally issued.</p></div>
    <div className="evidence-grid">
      <article className="evidence-card route-card tone-blue" data-reveal="left">
        <h3><Sketch icon={MapTrifold} size={27} />Room pair and transmission evidence</h3><p>Trace the candidate routes an engineer needs to review.</p>
        <figure className="route-figure"><img src={media('path-map.webp')} alt="Two adjacent studio rooms with a solid direct arrow and a dashed potential flanking route." width="1200" height="800" loading="lazy" /><span className="route-label route-source">Source room</span><span className="route-label route-receiving">Receiving room</span></figure>
        <div className="map-legend"><span><i className="swatch" />Direct route</span><span><i className="swatch swatch-dash" />Possible flanking route</span></div>
      </article>
      <article className="evidence-card ceiling-card tone-matcha" data-reveal="down" data-delay=".08">
        <h3><Sketch icon={Ruler} size={26} />Ceiling assumption</h3><p>Option B initially used 25 mm backing.</p>
        <img src={media('ceiling-section.webp')} alt="Section of a suspended slatted acoustic ceiling with backing and hangers." width="1200" height="400" loading="lazy" />
      </article>
      <article className="evidence-card material-card tone-apricot" data-reveal="right" data-delay=".12">
        <div><h3><Sketch icon={Blueprint} size={25} />Material sample</h3><p>The approved and installed backing was 50 mm.</p></div>
        <img src={media('material.webp')} alt="Honey oak slats over charcoal acoustic backing." width="1152" height="768" loading="lazy" />
      </article>
      <article className="evidence-card mini-evidence tone-pink" data-reveal="left"><Sketch icon={FileText} size={27} /><div><h3>Source excerpt</h3><p>Approved finish schedule · Rev D · 28 Aug 2026</p><a href="/demo">Read the cited row</a></div></article>
      <article className="evidence-card mini-evidence tone-dusty" data-reveal="right"><Sketch icon={Waveform} size={27} /><div><h3>Open measurement question</h3><p>Confirm test setup before attributing the 500 Hz difference.</p></div></article>
    </div>
    <ChartPreview />
  </section>;
}

function ModuleCards() {
  return <div className="module-grid">{modules.map((module, index) => <a className={'module-card tone-' + module.tone} href={'/platform/' + module.id} key={module.id} data-reveal={index % 2 ? 'right' : 'left'} data-delay={index % 2 ? '.09' : '0'}>
    <div className={'module-visual ' + (!module.image ? 'module-chart' : '')}>{module.image ? <img src={media(module.image)} alt="" loading="lazy" width="800" height="500" /> : <EvidenceChart compact />}</div><div className="module-card-copy"><h3><Sketch icon={moduleIcons[index]} size={24} />{module.title}</h3><p>{module.text}</p><span className="text-action"><InkLabel>Explore module</InkLabel><ArrowUpRight size={16} /></span></div>
  </a>)}</div>;
}

function UseCaseCards() {
  return <div className="use-grid">{useCases.map((item, index) => <article className="use-card" key={item.id} data-reveal="up" data-delay={index * .09}><a href={'/use-cases/' + item.id}><img src={media(item.image)} width="1200" height="800" alt={item.alt} loading="lazy" /><div><h3><Sketch icon={caseIcons[index]} size={26} />{item.title}</h3><ArrowUpRight size={20} /></div></a><p>{item.short}</p></article>)}</div>;
}

function PilotCards() {
  return <div className="pilot-grid">
    <article className="pilot-card tone-matcha" data-reveal="left"><Sketch icon={ClipboardText} size={28} /><h3>Paid Treatment Comparison evaluation</h3><p>Replay an authorized cohort of comparable completed rooms against your current process. Agree the baseline, reviewer and signed scope before work starts.</p><ul className="checklist"><li><CheckCircle />Room drawings and approved specifications</li><li><CheckCircle />Matched field measurements</li><li><CheckCircle />A data owner and named acoustic reviewer</li></ul><LinkButton href="/pilot">Discuss a paid evaluation</LinkButton></article>
    <article className="pilot-card tone-apricot" data-reveal="right"><Sketch icon={Ruler} size={28} /><h3>Proposed annual consultancy license</h3><strong className="price">30 000 CZK<span> / year</span></strong><p>Price hypothesis scoped by active projects. The paid evaluation is quoted separately.</p><a className="text-action" href="/pricing">See scope and pricing <ArrowRight size={16} /></a></article>
  </div>;
}

function FinalCTA() {
  return <section className="final-cta"><div className="wrap final-grid"><div data-reveal="left"><h2>Bring a room you’ve already measured.</h2><p>Tell us which room type your team could replay and who would verify the result.</p><div className="cta-row"><LinkButton href="/pilot" variant="light">Request a paid evaluation</LinkButton><LinkButton href="/demo" variant="dark-outline">Explore the fictional case</LinkButton></div></div><img data-reveal="right" src={media('material.webp')} alt="Timber slats and dark backing in cross section" width="1152" height="768" loading="lazy" /></div></section>;
}

function Home() {
  return <>
    <HomeHero />
    <EvidenceGrid />
    <StoryRail />
    <section className="wrap standard-section" id="platform"><SectionLead heading="Four products, one reviewable record.">The proposed AI workflow links a drawing callout to its source. Consultants approve inputs, review predictions and decide when further modeling or testing is needed.</SectionLead><ModuleCards /></section>
    <ReviewSequence LinkButton={LinkButton} />
    <section className="wrap standard-section" id="use-cases"><SectionLead heading="Start where design and measurement can be paired." direction="left">Three environments, each with a different decision to document.</SectionLead><UseCaseCards /></section>
    <section className="wrap standard-section feedback-strip"><div data-reveal="left"><h2>What would your team need to trust this record?</h2><p>Help shape the first evaluation. Tell us which source you would inspect first and which question should stay open.</p><LinkButton href="/feedback" variant="outline">Share practitioner feedback</LinkButton></div><article className="source-excerpt tone-blue" data-reveal="right"><FileText size={24} /><span className="technical">Example decision record</span><strong>Approved input update</strong><p>Signed schedule and installed assembly agree. Measurement cause remains open.</p><a href="/resources/example-record">View the example record</a></article></section>
    <section className="wrap standard-section" id="pricing"><SectionLead heading="Replay one room type with your own records.">The proposed paid evaluation begins with a scope, a baseline and the people authorized to review the evidence.</SectionLead><PilotCards /></section>
    <section className="wrap standard-section faq-grid"><div data-reveal="left"><SectionLead heading="Before you begin">AcousticBasis is a research-stage concept for acoustic consultancies and building services engineers.</SectionLead><a className="text-action" href="/trust">Review and data handling <ArrowRight size={16} /></a></div><div className="faq-list" data-reveal="right">{faq.map(([question, answer]) => <details key={question}><summary>{question}<CaretDown size={16} /></summary><p>{answer}</p></details>)}</div></section>
    <FinalCTA />
  </>;
}

function Detail({ item, kind }) {
  const isModule = kind === 'platform';
  return <>
    <section className="wrap inner-hero">
      <div><a className="breadcrumb" href={isModule ? '/platform' : '/use-cases'}>{isModule ? 'Platform' : 'Use cases'}</a><div className="technical">{item.title}</div><h1>{item.short}</h1><p>{item.text}</p><div className="cta-row"><LinkButton href={isModule || item.id === 'studios' ? '/demo' : '/pilot'}>{isModule || item.id === 'studios' ? 'Explore the fictional case' : 'Discuss an evaluation'}</LinkButton></div></div>
      <div className={'inner-image tone-' + item.tone}>{item.image ? <img src={media(item.image)} alt={item.alt} width="1200" height="800" /> : <EvidenceChart />}</div>
    </section>
    <section className="wrap standard-section detail-notes"><SectionLead heading={isModule ? 'How the review works' : 'What to evaluate'} />{item.details.map(([title, body], index) => { const Icon = [Blueprint, Ruler, ClipboardText][index]; return <article key={title} data-reveal={index % 2 ? 'right' : 'left'}><Icon size={25} /><h3>{title}</h3><p>{body}</p></article>; })}</section>
    <FinalCTA />
  </>;
}

function FormPage({ kind }) {
  const [status, setStatus] = useState(false);
  const pilot = kind === 'pilot';
  const feedback = kind === 'feedback';
  const heading = pilot ? 'Request a paid Treatment Comparison evaluation.' : feedback ? 'What would your team need to trust this record?' : 'Talk to us about a room, a workflow or a partnership.';

  function submit(event) {
    event.preventDefault();
    setStatus(true);
  }

  return <section className="wrap form-layout">
    <div className="form-intro"><h1>{heading}</h1><p>{pilot ? 'Tell us which completed room type you could replay, what records you can access, and who would own the technical review.' : feedback ? 'Inspect the fictional decision and tell us what is missing from the evidence.' : 'Use this concept intake to explore commercial, research and partner inquiries.'}</p><div className={'form-side tone-' + (pilot ? 'matcha' : 'pink')}><ClipboardText size={26} /><h2>{pilot ? 'Evaluation scope' : 'Studio 01 example'}</h2><p>{pilot ? 'Treatment Comparison. Paid evaluation quoted separately. Proposed annual license: 30 000 CZK, scoped by active projects.' : 'A reviewed backing correction with an open field-test question.'}</p><a href={pilot ? '/resources/evaluation-scorecard' : '/demo'}>{pilot ? 'Read the evaluation scorecard' : 'Explore the fictional case'}</a></div></div>
    <form className="intake-form" onSubmit={submit}>
      <p className="form-note"><strong>Concept preview.</strong> Submissions stay on this page and are cleared when you leave. Use fictional information here.</p>
      {status ? <div className="form-confirm" role="status"><CheckCircle size={28} /><h2>Example request completed.</h2><p>The proposed intake would use this information to discuss scope and access after follow-up consent.</p><button className="button outline" type="button" onClick={() => setStatus(false)}>Start another example</button></div> : <>
        <label>Work email<input required type="email" name="email" autoComplete="off" placeholder="name@example.com" /></label>
        <div className="field-pair"><label>Organization<input required name="organization" autoComplete="off" /></label><label>Role<input required name="role" autoComplete="off" /></label></div>
        {pilot ? <><label>Room type<select name="room" required defaultValue=""><option value="" disabled>Select a room type</option><option>Recording room</option><option>Meeting room</option><option>Teaching room</option><option>Other</option></select></label><label>Data permission<select defaultValue="Unknown" name="permission"><option>Unknown</option><option>Need authorization</option><option>Authorized for scoping</option></select></label><label>Scope and pilot interest<textarea required rows={3} name="scope" placeholder="Room types, available records and a named reviewer" /></label></> :
          <label>{feedback ? 'Your feedback' : 'Your inquiry'}<textarea required rows={4} name="comment" /></label>}
        <label className="checkbox"><input type="checkbox" name="followUp" /> This example can include a follow-up.</label>
        {pilot && <label className="checkbox"><input type="checkbox" name="research" /> Include a separate research updates opt-in.</label>}
        <button className="button draft-button primary" type="submit"><Sketch icon={ClipboardText} size={19} /><InkLabel>{pilot ? 'Preview evaluation request' : 'Preview submission'}</InkLabel></button>
      </>}
    </form>
  </section>;
}

const info = {
  '/about': ['Make the basis of acoustic design decisions visible.', 'AcousticBasis is a research-stage proposal for acoustic consultants and building services engineers. The aim is to help teams compare finishes, partitions and room geometry, then learn from what was installed and measured.', [['The first comparison', 'Start with one recording-room treatment decision. Pair the design basis with documented installations and field observations.'], ['Who reviews the evidence', 'Acoustic consultants select methods, decide when detailed modeling is needed and approve design advice.']]],
  '/trust': ['The consultancy controls the engineering decision.', 'The public preview uses fictional records. A future evaluation requires client-authorized records and an agreed transfer process.', [['Data owner', 'Confirm permission to share representative records, roles, retention, and deletion requirements before transfer.'], ['Named reviewer', 'The consultant selects the method, checks field measurements and owns the design decision.'], ['Budget owner', 'Agree the signed scope, commercial decision and renewal responsibility.']]],
  '/resources': ['Inspect the evidence and the evaluation method.', 'Start with the fictional record, then see how a consultancy would score a retrospective against its current workflow.', []],
  '/resources/example-record': ['A decision record you can inspect.', 'Studio 01 shows the exact marked sources, an approved future input change and an unresolved measurement question.', []],
  '/resources/evaluation-scorecard': ['How we’d test the workflow with your team.', 'Replay 30 comparable completed rooms. Agree a reviewer, scoring rules, adverse outcomes and a progression threshold before scoring.', [['Initial estimate error', 'Measure absolute error across matched rooms and agreed bands. Record missing measurements separately.'], ['Source-supported corrections', 'Count accepted corrections, wrong-source matches, false corrections and unresolved items.'], ['Options memo time', 'Measure time to an issue-ready memo under both workflows. Use the same scope and include reviewer time.']]],
  '/resources/sources': ['Market references and research limits.', 'Published references describe existing modeling and measurement methods. Commercial fit, integration, accuracy and pricing remain evaluation hypotheses.', []],
  '/privacy': ['Privacy for the AcousticBasis preview.', 'The public workbench uses fictional records. The example forms stay in the current browser and clear when you leave. They have no submission service.', [['Local interactions', 'Workbench decisions live in this browser view until you leave. You can choose to export a JSON record.'], ['Future evaluation', 'Authorized data access and transfer requirements belong in the signed evaluation scope.']]],
  '/terms': ['Terms for the AcousticBasis concept preview.', 'This preview contains fictional records, proposed products and illustrative comparisons. Paid evaluation terms would be agreed separately in writing.', [['Engineering review', 'Consultants choose the method, confirm field measurements and approve design advice.']]],
};

function InsetLinks({ path }) {
  if (path === '/resources') return <div className="cta-row"><LinkButton href="/resources/example-record">Example record</LinkButton><LinkButton href="/resources/evaluation-scorecard" variant="outline">Evaluation scorecard</LinkButton><LinkButton href="/resources/sources" variant="outline">Sources</LinkButton></div>;
  if (path === '/resources/sources') return <ul className="plain-list"><li><a href="https://www.soundofnumbers.net/sonarchitect/index.php/en/sonarchitect-iso/whatit">Sound of Numbers · SONarchitect</a></li><li><a href="https://odeon.dk/product/features/">ODEON room acoustics</a></li><li><a href="https://www.iso.org/standard/36201.html">ISO · Reverberation time in ordinary rooms</a></li></ul>;
  if (path === '/resources/example-record') return <><ChartPreview /><div className="cta-row"><LinkButton href="/demo" arrow>Review and download the example</LinkButton></div></>;
  return <div className="cta-row"><LinkButton href={path === '/resources/evaluation-scorecard' ? '/pilot' : '/contact'} variant="outline">{path === '/resources/evaluation-scorecard' ? 'Discuss the protocol' : 'Contact AcousticBasis'}</LinkButton></div>;
}

function InfoPage({ path }) {
  const [heading, body, details] = info[path];
  return <section className="wrap simple-page"><h1>{heading}</h1><p className="page-deck">{body}</p>
    {details.length > 0 && <div className="detail-notes detail-grid">{details.map(([title, copy]) => <article key={title} data-reveal="up"><FileText size={24} /><h2>{title}</h2><p>{copy}</p></article>)}</div>}
    <InsetLinks path={path} />
  </section>;
}

function Demo({ path }) {
  return <section className="wrap demo-page"><div className="demo-lead"><div><a className="breadcrumb" href="/platform/treatment-comparison">Treatment Comparison</a><h1>Review a fictional recording-room renovation.</h1><p>Compare the two ceiling options, inspect the supporting sources and record a decision for the next estimate.</p></div><Status>CONCEPT PREVIEW</Status></div><Workbench initialCase={path.endsWith('/studio-02') ? 'studio-02' : 'studio-01'} /><div className="cta-row"><LinkButton href="/pilot">Request a paid evaluation</LinkButton><LinkButton href="/feedback" variant="outline">Share practitioner feedback</LinkButton></div></section>;
}

function SignIn() {
  const [complete, setComplete] = useState(false);
  const confirmation = useRef(null);

  useEffect(() => {
    if (complete) confirmation.current?.focus();
  }, [complete]);

  function previewSignIn(event) {
    event.preventDefault();
    setComplete(true);
  }

  return <section className="wrap sign-in-layout" aria-labelledby="sign-in-heading">
    <div className="sign-in-form-pane">
      <div className="sign-in-emblem"><img src="/brand/mark-primary.svg" alt="" width="138" height="124" /></div>
      <h1 id="sign-in-heading">Sign in to AcousticBasis</h1>
      <p>Workspace access is by invitation. Use a work email to preview the one-time link flow.</p>
      {complete ? <div className="sign-in-confirmation tone-matcha" ref={confirmation} tabIndex={-1} role="status">
        <Sketch icon={CheckCircle} size={24} /><h2>Sign-in preview complete</h2><p>A live workspace would send a one-time link at this step. You can open the fictional workspace here.</p><LinkButton href="/demo" arrow>Open demo workspace</LinkButton><button type="button" className="reset-decision" onClick={() => setComplete(false)}>Try a different example</button>
      </div> : <form className="sign-in-form" onSubmit={previewSignIn}>
        <label htmlFor="workspace-email">Work email</label><input id="workspace-email" type="email" name="workspace-email" placeholder="name@consultancy.example" required autoComplete="off" aria-describedby="sign-in-preview-note" />
        <p className="sign-in-note" id="sign-in-preview-note">Demo only. Use an example address. This form stays in the browser.</p>
        <button type="submit" className="button primary draft-button"><Sketch icon={EnvelopeSimple} size={20} /><InkLabel>Preview email sign-in</InkLabel><ArrowRight size={17} aria-hidden="true" /></button>
      </form>}
      <div className="sign-in-links"><a href="/demo" className="draft-link"><Sketch icon={Compass} size={19} />Open the public walkthrough</a><a href="/contact">Ask about workspace access</a></div>
    </div>
    <aside className="sign-in-sheet tone-matcha">
      <div className="sign-in-sheet-header"><span className="technical"><Sketch icon={Blueprint} size={19} /> WORKSPACE PREVIEW</span><span className="technical">STUDIO 01</span></div>
      <img src={media('hero-plan-small.webp')} width="860" height="645" alt="Illustrative recording-studio floor plan from the public Treatment Comparison case" />
      <div className="sign-in-sheet-caption"><div><h2>Treatment Comparison</h2><p>Two ceiling options, one field result and a reviewable decision.</p></div><Status tone="pink">Fictional case</Status></div>
    </aside>
  </section>;
}


function FundingAnnouncement() {
  return <aside className="funding-announcement" aria-label="Funding announcement"><a href="/news/redqueen-funding"><time dateTime="2026-11-18">18. 11. 2026</time><strong>AcousticBasis raises USD 850,000 from RedQueen Fund</strong><span>Read the announcement ↗</span></a></aside>;
}

function FundingArticle() {
  return <article className="wrap simple-page press-article">
    <span className="technical">Company news · <time dateTime="2026-11-18">18. 11. 2026</time></span>
    <h1>AcousticBasis announces USD 850,000 in funding from RedQueen Fund.</h1>
    <p className="page-deck">Praha, Czechia — AcousticBasis has secured USD 850,000 in funding from RedQueen Fund. The announcement is dated 18 November 2026.</p>
    <h2>Evidence for building acoustics decisions</h2>
    <p>AcousticBasis develops a workflow for acoustic consultants and building services engineers to compare acoustic designs against what was measured after installation. AI reads room plans and identifies dimensions, construction details and material assumptions for consultants to review alongside their sources.</p>
    <p>The product suite comprises Room Plan Intake, Treatment Comparison, Transmission Paths and Acoustic Test Review. Treatment Comparison is the first paid evaluation module, connecting treatment alternatives with approved specifications, installed materials and field measurements.</p>
    <h2>A reviewable path from drawing to measurement</h2>
    <p>The public walkthrough presents a fictional recording-room renovation. It shows how a consultant can inspect the source behind a suggested material correction, record a reviewed decision and retain an unresolved measurement question in the exported record.</p>
    <p>Acoustic consultants select engineering methods, confirm field measurements and approve design advice. Evaluations compare the proposed workflow with the consultancy’s current process using representative records and an agreed review protocol.</p>
    <h2>About AcousticBasis</h2>
    <p>AcousticBasis operates in the built environment sector from Czechia, serving acoustic consultancy teams working on studios, offices and campuses.</p>
    <address>V Korytech 1536/8<br />100 00  Praha<br />CZECHIA</address>
    <p className="contact-email" aria-disabled="true">hello@acousticbasis.com</p>
    <p>Investor website · <a href="https://redqueenfund.com" target="_blank" rel="noreferrer">RedQueen Fund</a></p>
    <div className="cta-row"><LinkButton href="/demo">Explore Treatment Comparison</LinkButton><LinkButton href="/contact" variant="outline">Contact AcousticBasis</LinkButton></div>
  </article>;
}

function RouteContent({ path }) {
  if (path === '/') return <Home />;
  if (path === '/news' || path === '/news/redqueen-funding') return <FundingArticle />;
  if (path === '/sign-in') return <SignIn />;
  if (/^\/demo(?:\/(?:queue|cases\/studio-0[12]))?$/.test(path)) return <Demo path={path} />;
  if (['/pilot', '/feedback', '/contact'].includes(path)) return <FormPage kind={path.slice(1)} />;
  if (path === '/pricing') return <section className="wrap simple-page"><h1>Scope the paid evaluation before choosing a license.</h1><p className="page-deck">Start with a paid Treatment Comparison quote, based on the number of rooms, available evidence and your current workflow.</p><PilotCards /></section>;
  if (path === '/platform') return <section className="wrap simple-page"><h1>One reviewable record from drawing to field test.</h1><p className="page-deck">Four proposed products connect room intake, design comparisons, path evidence and post-installation review.</p><ModuleCards /></section>;
  if (path === '/use-cases') return <section className="wrap simple-page"><h1>Compare rooms where the evidence can be matched.</h1><p className="page-deck">Start with a recurring room type and one decision worth replaying.</p><UseCaseCards /></section>;
  if (Object.hasOwn(info, path)) return <InfoPage path={path} />;
  const selectedModule = modules.find((item) => path === '/platform/' + item.id);
  if (selectedModule) return <Detail item={selectedModule} kind="platform" />;
  const selectedCase = useCases.find((item) => path === '/use-cases/' + item.id);
  if (selectedCase) return <Detail item={selectedCase} kind="use-cases" />;
  return <section className="wrap simple-page"><h1>This page could not be found.</h1><LinkButton href="/">Return to AcousticBasis</LinkButton></section>;
}

export function App() {
  const root = useRef(null);
  const [motionOff, setMotionOff] = useState(() => {
    try {
      return window.localStorage.getItem('acousticbasis-motion') === 'off';
    } catch {
      return false;
    }
  });
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  useStoryMotion(root, !motionOff);
  useEffect(() => {
    const slug = path.split('/').filter(Boolean).at(-1);
    const item = [...modules, ...useCases].find((entry) => entry.id === slug);
    if (item) document.title = item.title + ' | AcousticBasis';
    if (path.startsWith('/demo')) document.title = 'Fictional walkthrough | AcousticBasis';
    if (path.startsWith('/news')) document.title = 'USD 850,000 funding from RedQueen Fund | AcousticBasis';
    if (path === '/sign-in') document.title = 'Sign in | AcousticBasis';
  }, [path]);
  function toggleMotion() {
    const next = !motionOff;
    setMotionOff(next);
    try {
      window.localStorage.setItem('acousticbasis-motion', next ? 'off' : 'on');
    } catch {
      // The current view can still honor the choice when storage is unavailable.
    }
  }
  return <div ref={root} className="site" data-motion={motionOff ? 'off' : 'on'}><a className="skip-link" href="#main-content">Skip to content</a><Header path={path} /><main id="main-content"><FundingAnnouncement /><RouteContent path={path} /></main><Footer motionOff={motionOff} onToggleMotion={toggleMotion} /></div>;
}
