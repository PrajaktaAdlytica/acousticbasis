import { useLayoutEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prepareHeroDrawing } from './heroDrawing.js';

gsap.registerPlugin(ScrollTrigger);

const directions = {
  left: { x: -48 },
  right: { x: 48 },
  up: { y: 36 },
  down: { y: -33 },
};
const chapterStops = [3.55, 5.3, 7.37];
const chapterStarts = [2.75, 4.58, 6.38];
const finalBeat = 8.55;

function revealHero(scene, { desktop, immersive }) {
  const figure = scene.querySelector('[data-hero-plan]');
  if (!figure) return () => {};
  const artwork = figure.querySelector('.hero-art');
  const canvas = figure.querySelector('[data-hero-drawing]');
  const replay = figure.querySelector('[data-hero-replay]');
  const point = figure.querySelector('.hero-point');
  const leader = figure.querySelector('.hero-leader');
  const label = figure.querySelector('.hero-field-label');
  const lines = scene.querySelectorAll('[data-hero-line]');
  const drawing = prepareHeroDrawing(canvas);
  if (!drawing) return () => {};

  const playhead = { seconds: 0 };
  const start = performance.now();
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
  intro
    .set(canvas, { opacity: 1 }, 0)
    .set(artwork, { opacity: 0, clipPath: 'ellipse(0% 0% at 54% 50.5%)' }, 0)
    .set(lines, { yPercent: 135, opacity: 0 }, 0)
    .set([point, leader, label], { opacity: 0 }, 0)
    .set(leader, { scaleX: 0 }, 0)
    .set(label, { x: -7 }, 0)
    .to(playhead, {
      seconds: 1.61, duration: 1.61, ease: 'none',
      onUpdate: () => drawing.paint(playhead.seconds),
    }, 0)
    .to(lines, { yPercent: 0, opacity: 1, duration: 0.53, stagger: 0.15, ease: 'power3.out' }, 0.88)
    .to(artwork, {
      opacity: 1, clipPath: 'ellipse(88% 88% at 54% 50.5%)', duration: 0.7,
      ease: 'power2.inOut',
    }, 1.50)
    .to(canvas, { opacity: 0, duration: 0.49 }, 1.75)
    .to(point, { opacity: 1, duration: 0.18 }, 1.98)
    .to(leader, { opacity: 1, scaleX: 1, duration: 0.23 }, 2.08)
    .to(label, { opacity: 1, x: 0, duration: 0.28 }, 2.19)
    .set(artwork, { clearProps: 'opacity,clipPath' }, 2.47);

  intro.timeScale(immersive ? 1 : 1.62);

  function play() {
    drawing.paint(0);
    intro.restart();
  }

  function ready() {
    figure.dataset.heroReady = 'true';
    if (performance.now() - start < 500) play();
  }

  replay.addEventListener('click', play);
  if (artwork.naturalWidth > 0) ready();
  else artwork.addEventListener('load', ready, { once: true });

  if (desktop) {
    gsap.to(figure, {
      yPercent: 7,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  return () => {
    artwork.removeEventListener('load', ready);
    replay.removeEventListener('click', play);
    delete figure.dataset.heroReady;
    drawing.dispose();
  };
}

function createEvidenceScene(scene, lenis) {
  const stage = scene.querySelector('[data-story-stage]');
  if (!stage) return () => {};
  const element = (name) => stage.querySelector('[data-scene-' + name + ']');
  const intro = element('intro');
  const drawing = element('drawing');
  const plan = element('plan');
  const ink = element('ink');
  const color = element('color');
  const sweep = element('sweep');
  const marks = Array.from(stage.querySelectorAll('[data-scene-tick]'));
  const material = element('material');
  const chart = element('chart');
  const captions = Array.from(stage.querySelectorAll('.story-caption'));
  const dots = Array.from(stage.querySelectorAll('[data-story-dot]'));
  const progress = stage.querySelector('[data-story-progress]');
  const header = scene.querySelector('.site-header');

  stage.dataset.scrubbing = 'true';
  gsap.set(drawing, { xPercent: -50, yPercent: -50, left: '50%' });
  gsap.set(ink, { clipPath: 'inset(98% 0 0 0)', autoAlpha: 0.85 });
  gsap.set(sweep, { top: '94%', autoAlpha: 0 });
  gsap.set([color, material, chart, ...captions, ...marks], { autoAlpha: 0 });

  let previous = -2;
  function selectChapter(index) {
    if (index === previous) return;
    previous = index;
    stage.dataset.chapter = String(index);
    dots.forEach((button, buttonIndex) => {
      if (index === buttonIndex) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  selectChapter(-1);
  const sequence = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
  sequence
    .to(intro, { autoAlpha: 0, y: -24, duration: 0.54 }, 0.54)
    .to(sweep, { autoAlpha: 0.86, duration: 0.12 }, 0.82)
    .to(ink, { clipPath: 'inset(0% 0 0 0)', duration: 1.41 }, 0.82)
    .to(sweep, { top: '4%', duration: 1.41 }, 0.82)
    .to(sweep, { autoAlpha: 0, duration: 0.28 }, 2.1)
    .to(drawing, { left: '29%', scale: 0.91, duration: 0.73 }, 2.35)
    .to(color, { autoAlpha: 1, duration: 0.78 }, 2.38)
    .fromTo(marks, { x: -14, scale: 0.92 }, { x: 0, scale: 1, autoAlpha: 1, duration: 0.33, stagger: 0.19 }, 2.66)
    .fromTo(captions[0], { x: 36 }, { x: 0, autoAlpha: 1, duration: 0.55 }, 2.85)
    .to(captions[0], { y: -24, autoAlpha: 0, duration: 0.45 }, 4.1)
    .to(plan, { y: -22, autoAlpha: 0, duration: 0.44 }, 4.22)
    .fromTo(material, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', autoAlpha: 1, duration: 0.63 }, 4.36)
    .fromTo(captions[1], { x: 36 }, { x: 0, autoAlpha: 1, duration: 0.53 }, 4.74)
    .to(captions[1], { y: -24, autoAlpha: 0, duration: 0.4 }, 5.96)
    .to(material, { y: -24, autoAlpha: 0, duration: 0.48 }, 6.03)
    .fromTo(chart, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', autoAlpha: 1, duration: 0.68 }, 6.16)
    .fromTo(captions[2], { x: 36 }, { x: 0, autoAlpha: 1, duration: 0.53 }, 6.53)
    .to(progress, { scaleX: 1, duration: finalBeat, ease: 'none' }, 0);

  sequence.eventCallback('onUpdate', () => {
    const time = sequence.time();
    selectChapter(chapterStarts.findLastIndex((start) => time >= start));
  });

  const scroll = ScrollTrigger.create({
    trigger: stage,
    animation: sequence,
    start: () => 'top top+=' + Math.round(header?.getBoundingClientRect().height || 74),
    end: () => '+=' + Math.round(window.innerHeight * 3.65),
    pin: true,
    scrub: 0.64,
    invalidateOnRefresh: true,
  });
  function goTo(event) {
    const button = event.target.closest('[data-story-dot]');
    if (!button) return;
    const position = chapterStops[Number(button.dataset.storyDot)] / finalBeat;
    lenis.scrollTo(scroll.start + (scroll.end - scroll.start) * position, { duration: 0.95 });
  }
  stage.addEventListener('click', goTo);

  return () => {
    stage.removeEventListener('click', goTo);
    delete stage.dataset.scrubbing;
    delete stage.dataset.chapter;
    dots.forEach((button) => button.removeAttribute('aria-current'));
  };
}

function enableInkFollower(scene) {
  const plate = scene.querySelector('[data-ink-field]');
  if (!plate) return () => {};
  const xTo = gsap.quickTo(plate, '--ink-x', { duration: 0.24, ease: 'power3.out' });
  const yTo = gsap.quickTo(plate, '--ink-y', { duration: 0.24, ease: 'power3.out' });

  function move(event) {
    if (event.pointerType !== 'mouse') return;
    const box = plate.getBoundingClientRect();
    plate.dataset.inkActive = 'true';
    xTo(event.clientX - box.left);
    yTo(event.clientY - box.top);
  }

  function leave() {
    delete plate.dataset.inkActive;
  }

  plate.addEventListener('pointermove', move);
  plate.addEventListener('pointerleave', leave);
  return () => {
    leave();
    plate.removeEventListener('pointermove', move);
    plate.removeEventListener('pointerleave', leave);
    plate.style.removeProperty('--ink-x');
    plate.style.removeProperty('--ink-y');
  };
}

export function useStoryMotion(root, enabled) {
  useLayoutEffect(() => {
    if (!enabled || !root.current) return;
    const scene = root.current;
    const conditions = gsap.matchMedia(scene);

    conditions.add({
      immersive: '(min-width: 600px) and (min-height: 560px) and (pointer: fine)',
      desktop: '(min-width: 1024px)',
      narrow: '(max-width: 599px), (max-height: 559px), (pointer: coarse), (pointer: none)',
      reduced: '(prefers-reduced-motion: reduce)',
    }, (context) => {
      const { immersive, desktop, reduced } = context.conditions;
      if (reduced) return;

      let lenis;
      let tick;
      if (immersive && !scene.querySelector('.workbench')) {
        lenis = new Lenis({ autoRaf: false, anchors: false, duration: 0.95 });
        lenis.on('scroll', ScrollTrigger.update);
        tick = (time) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
      }

      const removeHeroEvents = revealHero(scene, { desktop, immersive });
      for (const item of scene.querySelectorAll('[data-reveal]')) {
        const direction = directions[item.dataset.reveal] ?? directions.up;
        gsap.from(item, {
          ...direction, opacity: 0.15, duration: 0.68, ease: 'power2.out',
          delay: Number(item.dataset.delay || 0),
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 88%', once: true },
        });
      }

      const removeEvidenceEvents = lenis ? createEvidenceScene(scene, lenis) : () => {};
      const removeInkEvents = immersive ? enableInkFollower(scene) : () => {};
      let disposed = false;
      document.fonts.ready.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
      return () => {
        disposed = true;
        removeHeroEvents();
        removeInkEvents();
        removeEvidenceEvents();
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
      };
    });

    return () => conditions.revert();
  }, [root, enabled]);
}
