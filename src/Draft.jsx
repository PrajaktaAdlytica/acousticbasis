import {
  ArrowDownRight, Blueprint, Buildings, Compass, FileText,
  MapTrifold, PencilSimple, Ruler, Waveform,
} from '@phosphor-icons/react';
import { EvidenceChart } from './Evidence.jsx';
import { media, steps } from './content.js';

export const moduleIcons = [Blueprint, Ruler, MapTrifold, Waveform];
export const caseIcons = [Waveform, Buildings, Compass];
const storyIcons = [Blueprint, Ruler, Waveform];

export function Sketch({ icon: Icon, size = 21 }) {
  return <span className="sketch-icon" aria-hidden="true" style={{ '--sketch-size': size + 'px' }}>
    <Icon size={size} weight="light" />
    <Icon size={size} weight="light" className="sketch-echo" />
  </span>;
}

export function InkLabel({ children }) {
  return <span className="ink-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>;
}

export function StoryRail() {
  const chapterNames = ['Drawing', 'Installed backing', 'Field result'];
  return <section className="story-band" aria-labelledby="story-heading">
    <div className="story-stage" data-story-stage id="studio-study">
      <div className="wrap story-top"><span className="technical"><Sketch icon={Compass} size={22} /> Studio 01 · Evidence study</span><a className="draft-link" href="/demo"><InkLabel>Open the workbench</InkLabel><Sketch icon={ArrowDownRight} size={17} /></a></div>
      <div className="story-canvas">
        <div className="wrap story-opening" data-scene-intro>
          <h2 id="story-heading">Follow the evidence<br className="desktop-break" /> through Studio 01.</h2>
          <p>From the room drawing to the field result.</p>
        </div>
        <div className="story-drawing" data-scene-drawing>
          <div className="scene-plate scene-plate-plan" data-scene-plan>
            <img src={media('hero-plan-small.webp')} alt="" aria-hidden="true" width="1448" height="1086" loading="eager" className="scene-ink" data-scene-ink />
            <img src={media('hero-plan-small.webp')} alt="" aria-hidden="true" width="1448" height="1086" loading="eager" className="scene-color" data-scene-color />
            <span className="scene-sweep" data-scene-sweep aria-hidden="true" />
            <span className="drawing-tick tick-a" data-scene-tick aria-hidden="true">A-301 · REV C</span>
            <span className="drawing-tick tick-b" data-scene-tick aria-hidden="true">CEILING C-02</span>
            <span className="drawing-tick tick-c" data-scene-tick aria-hidden="true">STUDIO 01</span>
          </div>
          <div className="scene-plate scene-plate-material" data-scene-material>
            <img src={media('material.webp')} alt="" aria-hidden="true" width="1152" height="768" loading="eager" />
            <span className="scene-plate-label technical">C-02 · Installed assembly</span>
          </div>
          <div className="scene-plate scene-plate-chart" data-scene-chart><span className="scene-plate-label technical">Reverberation time · seconds</span><EvidenceChart compact /></div>
        </div>
        <div className="story-track wrap" data-story-track>
          {steps.map((step, index) => <article className="story-panel" key={step.title}>
            <div className="story-panel-content">
              <div className={'story-visual tone-' + step.tone}>{step.image ? <img src={media(step.image)} alt={step.alt} width="900" height="560" loading="lazy" /> : <EvidenceChart compact />}</div>
              <div className="story-caption"><span className="technical"><Sketch icon={storyIcons[index]} size={20} /> {step.note}</span><h3>{step.title}</h3><p>{step.summary}</p><div className="story-value"><strong>{step.value}</strong><span>{step.valueLabel}</span></div></div>
            </div>
          </article>)}
        </div>
      </div>
      <div className="wrap story-controls">
        <div className="story-progress" aria-hidden="true"><span data-story-progress /></div>
        <div className="story-steps" aria-label="Evidence chapters">{chapterNames.map((name, index) => <button type="button" data-story-dot={index} key={name}><Sketch icon={storyIcons[index]} size={19} /><InkLabel>{name}</InkLabel></button>)}</div>
      </div>
    </div>
  </section>;
}

export function ReviewSequence({ LinkButton }) {
  return <section className="wrap review-sequence" aria-labelledby="review-heading">
    <div className="section-lead" data-reveal="up"><h2 id="review-heading">The acoustic lead owns the decision.</h2><p>Separate what the sources confirm from what the field test still leaves open.</p></div>
    <div className="review-sheet">
      <article className="review-strip">
        <div className="review-art tone-matcha" data-reveal="left"><img src={media('ceiling-section.webp')} alt="Architectural section of the ceiling and backing assembly" width="1200" height="400" loading="lazy" /><span className="review-stamp technical"><Sketch icon={Ruler} size={19} /> 50 mm verified</span></div>
        <div className="review-copy" data-reveal="right"><span className="review-rule"><Sketch icon={FileText} size={20} /> Approved finish schedule · Rev D</span><h3>Check the installed backing.</h3><p>The finish schedule and installation record agree. Use the verified 50 mm input for future estimates of the same assembly.</p></div>
      </article>
      <article className="review-strip review-strip-reverse">
        <div className="review-art tone-blue" data-reveal="right"><EvidenceChart compact /><span className="review-stamp technical"><Sketch icon={Waveform} size={19} /> 500 Hz · Open follow-up</span></div>
        <div className="review-copy" data-reveal="left"><span className="review-rule"><Sketch icon={PencilSimple} size={20} /> Mira Rowan · Acoustic project lead</span><h3>Leave the measurement cause open.</h3><p>Verify the field-test setup and repeat positions before attributing the difference.</p><LinkButton href="/demo" arrow>Open the case workbench</LinkButton></div>
      </article>
    </div>
  </section>;
}
