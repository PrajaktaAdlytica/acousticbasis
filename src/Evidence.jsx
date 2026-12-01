import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, CheckCircle, FileText, Info, XCircle } from '@phosphor-icons/react';
import caseRecord from './case.json';
import { media } from './content.js';

const Chart = lazy(() => import('./Chart.jsx'));
const reportText = 'Verify the field-test setup and request repeat-position data before attributing the difference.';

export function EvidenceChart({ compact = false }) {
  const host = useRef(null);
  const [isNear, setIsNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '360px' });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const pending = <div className={'chart-pending' + (compact ? ' compact' : '')}>Loading comparison chart</div>;
  return <div ref={host} className="chart-host">{isNear ? <Suspense fallback={pending}><Chart compact={compact} /></Suspense> : pending}</div>;
}

export function Status({ children, tone = 'matcha' }) {
  return <span className={'status tone-' + tone}>{children}</span>;
}

const cases = [
  { id: 'studio-01', title: 'Studio 01', detail: 'Recording-room renovation' },
  { id: 'studio-02', title: 'Studio 02', detail: 'Editing suite refurbishment' },
];
const unresolvedSources = [
  { id: 'AB-02-A205', title: 'Room plan A-205', version: 'Rev B', issueDate: '2026-09-03', location: 'Ceiling CT-03', excerpt: 'The plan calls out CT-03. The installed backing and its thickness remain unverified.', fictional: true },
  { id: 'AB-02-SPEC', title: 'Approved finish schedule', version: 'Rev C', issueDate: '2026-09-09', location: 'Ceiling CT-03', excerpt: 'The schedule records the specified assembly. Evidence from installation is pending.', fictional: true },
  { id: 'AB-02-TEST', title: 'Field report request', version: 'Request', issueDate: '2026-10-05', location: 'Studio 02', excerpt: 'A matched room test has yet to be received in the example.', fictional: true },
];
const labels = {
  approved: 'Approved input update', dismissed: 'Suggestion dismissed', open: 'Left open',
};
const decisionActions = {
  approved: 'Approve future input change', dismissed: 'Dismiss suggestion', open: 'Leave open',
};
const studioTwoGap = {
  status: 'Open', summary: 'Installation verification and a matched room report are missing.',
  owner: 'Mira Rowan', nextAction: 'Request the CT-03 installation record and a matched Studio 02 field report.',
  sourceIds: ['AB-02-SPEC', 'AB-02-TEST'],
};

function fileDate(value) {
  return new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
}

export function Workbench({ initialCase = 'studio-01' }) {
  const [caseId, setCaseId] = useState(initialCase);
  const [sourceIndex, setSourceIndex] = useState(initialCase === 'studio-01' ? 2 : 0);
  const [history, setHistory] = useState({});
  const [exported, setExported] = useState({});
  const active = cases.find((item) => item.id === caseId);
  const complete = caseId === 'studio-01';
  const sources = complete ? caseRecord.sources : unresolvedSources;
  const source = sources[sourceIndex];
  const currentHistory = history[caseId] || [];
  const decision = currentHistory.at(-1);
  const gap = complete ? caseRecord.unresolvedGap : studioTwoGap;

  const activate = (id) => {
    setCaseId(id);
    setSourceIndex(id === 'studio-01' ? 2 : 0);
  };

  const decide = (state) => {
    const entry = {
      state: labels[state], action: decisionActions[state], actor: 'Mira Rowan', at: new Date().toISOString(),
      note: state === 'approved' ? caseRecord.reviewedDecision.note : state === 'dismissed' ? 'The suggested input change was dismissed in the concept preview. The field question remains open.' : gap.nextAction,
    };
    setHistory((previous) => ({ ...previous, [caseId]: [...(previous[caseId] || []), entry] }));
    setExported((previous) => ({ ...previous, [caseId]: false }));
  };

  const reset = () => {
    setHistory((previous) => ({ ...previous, [caseId]: [] }));
    setExported((previous) => ({ ...previous, [caseId]: false }));
  };

  const download = () => {
    const original = complete ? caseRecord : {
      schemaVersion: caseRecord.schemaVersion, previewLabel: caseRecord.previewLabel,
      simulationLabel: caseRecord.simulationLabel, caseId: 'AB-DEMO-002',
      organization: caseRecord.organization, room: { name: active.title, type: active.detail },
      sources, assignedReviewer: caseRecord.assignedReviewer, unresolvedGap: gap,
    };
    const output = {
      ...original, reviewedDecision: decision || null, decisionHistory: currentHistory,
      caseStatus: decision ? decision.state + ' · Follow-up open' : complete ? 'Needs review' : 'Open evidence',
      export: { status: 'Example export', format: 'json', generatedAt: new Date().toISOString() },
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(output, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'AcousticBasis-' + caseId + '.json';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExported((previous) => ({ ...previous, [caseId]: true }));
  };

  return <section className="workbench" aria-label="Treatment Comparison workbench">
    <header className="workbench-top"><div className="workbench-brand">
      <img src="/brand/mark-reverse.svg" alt="" width="138" height="124" />
      <div><strong>Treatment Comparison</strong><span>Vellum Junction Acoustics</span></div>
    </div><span className="data-label">DEMO · SIMULATED DATA</span></header>
    <div className="workbench-grid">
      <aside className="case-queue" aria-label="Case queue">
        <h2>Case queue</h2>
        <div className="queue-rows">{cases.map((item) => <button type="button" key={item.id} onClick={() => activate(item.id)} aria-pressed={item.id === caseId}><strong>{item.title}</strong><span>{item.detail}</span><small>{history[item.id]?.at(-1)?.state || (item.id === 'studio-01' ? 'Needs review' : 'Open evidence')}</small></button>)}</div>
        <details data-lenis-prevent><summary>Studio 03 · Completed</summary><p>Voice booth fit-out. The finish schedule and installation evidence matched. Reviewed 7 Oct 2026.</p></details>
      </aside>
      <div className="case-body">
        <div className="case-heading"><div><span className="technical">{complete ? 'AB-DEMO-001' : 'AB-DEMO-002'}</span><h2>{active.title}</h2><p>{active.detail}</p></div><Status tone={decision?.state === labels.approved ? 'matcha' : 'dusty'}>{decision?.state || (complete ? 'Needs review' : 'Open evidence')}</Status></div>
        {complete ? <>
          <div className="options-grid"><div><span className="technical">Option A</span><strong>Perforated gypsum</strong><p>25 mm backing</p></div><div><span className="technical">Option B · Design selection</span><strong>Timber slats</strong><p>25 mm backing assumed</p></div></div>
          <h3>Reverberation time</h3><EvidenceChart />
          <div className="finding-card tone-matcha"><FileText size={20} /><div><strong>Proposed input correction</strong><p>Use the verified 50 mm backing for future estimates of this assembly.</p></div></div>
        </> : <div className="finding-card tone-blue"><Info size={22} /><div><strong>Evidence needed before comparison</strong><p>Request the installed material verification and a matched field measurement.</p></div></div>}
        <div className="finding-card tone-dusty"><Info size={20} /><div><strong>{complete ? 'What caused the 500 Hz difference?' : 'Installation and matched field test'}</strong><p>{complete ? reportText : gap.nextAction}</p></div></div>
      </div>
      <aside className="source-pane" aria-label="Source evidence">
        <h2>Source evidence</h2>
        <div className="source-list">{sources.map((item, index) => <button type="button" aria-pressed={index === sourceIndex} onClick={() => setSourceIndex(index)} key={item.id}><FileText size={17} /><span>{item.title}<small>{item.version} · {fileDate(item.issueDate)}</small></span></button>)}</div>
        <div className="source-excerpt tone-pink" aria-live="polite"><span className="technical">{source.id}</span><strong>{source.location}</strong><p>{source.excerpt}</p></div>
      </aside>
        <div className="reviewer-block"><h3>Review decision</h3><p>Mira Rowan · Acoustic project lead</p>
          <div className="review-actions">
            {complete && <><button type="button" className="button primary" onClick={() => decide('approved')}><CheckCircle size={17} weight="light" /> Approve future input change</button><button type="button" className="button outline" onClick={() => decide('dismissed')}><XCircle size={17} weight="light" /> Dismiss suggestion</button></>}
            <button type="button" className="button outline" onClick={() => decide('open')}>Leave open</button>
          </div>
          {decision && <><div className="decision-log" role="status"><strong>{decision.state}</strong><p>{decision.note}</p></div><button className="reset-decision" type="button" onClick={reset}>Reset this example</button></>}
          {currentHistory.length > 1 && <details><summary>Decision history ({currentHistory.length})</summary><ol>{currentHistory.map((entry, index) => <li key={index}>{entry.action} · {entry.actor}</li>)}</ol></details>}
        </div>
    </div>
    <footer className="workbench-bottom"><span>{exported[caseId] ? 'Example export downloaded' : 'Example export available'}</span><button type="button" onClick={download} className="button outline"><ArrowDown size={17} weight="light" /> Download example record</button></footer>
  </section>;
}

export function ChartPreview() {
  return <article className="chart-preview" data-reveal="up"><div className="preview-chart"><h3>Design vs. measured result</h3><p>Reverberation time by octave band</p><EvidenceChart /></div><div className="chart-notes"><img src={media('hero-plan.webp')} alt="" loading="lazy" width="1448" height="1086" /><span className="technical">Studio 01 · 500 Hz</span><strong>+0.07 s</strong><p>Option B estimate 0.36 s<br />Fictional field point 0.43 s</p><a href="/demo">Inspect the evidence</a></div></article>;
}
