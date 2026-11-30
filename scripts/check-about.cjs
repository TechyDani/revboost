// Actual-page motion and interaction checks with deterministic DOM geometry.
// This verifies behavior and cleanup, not a rendered browser comparison.
const assert = require('node:assert/strict');
async function main() {
  const { Window } = await import('happy-dom');
  const window = new Window({ url: 'http://127.0.0.1:3000/about', width: 1440, height: 900 });
  for (const name of ['window', 'Window', 'document', 'navigator', 'HTMLElement', 'Element', 'SVGElement', 'Node', 'NodeList', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Image', 'DOMRect', 'Event', 'MouseEvent', 'history', 'location']) Object.defineProperty(globalThis, name, { configurable: true, value: name === 'window' ? window : window[name] });
  for (const name of ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'matchMedia', 'scrollTo']) globalThis[name] = window[name].bind(window);
  for (const name of ['innerWidth', 'innerHeight', 'pageXOffset', 'pageYOffset']) Object.defineProperty(globalThis, name, { configurable: true, get: () => window[name] });
  globalThis.self = window; globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const visibility = new Map(), playing = new Set();
  Object.defineProperty(globalThis, 'IntersectionObserver', { configurable: true, value: class extends window.IntersectionObserver {
    constructor(callback, options) { super(callback, options); this.callback = callback; }
    observe(target) { const notify = entries => this.callback(entries, this); notify.observer = this; visibility.set(target, notify); }
    disconnect() { for (const [target, notify] of visibility) if (notify.observer === this) visibility.delete(target); super.disconnect(); }
  } });
  window.HTMLMediaElement.prototype.play = function () { playing.add(this); return Promise.resolve(); };
  window.HTMLMediaElement.prototype.pause = function () { playing.delete(this); };
  if (!document.fonts) { const fonts = new window.EventTarget(); fonts.ready = Promise.resolve(); Object.defineProperty(document, 'fonts', { value: fonts }); }
  Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return innerWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { configurable: true, get() { return innerHeight - (innerWidth < 768 ? 64 : 80); } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return this.clientWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return this.classList.contains('header') ? 80 : this.clientHeight; } });
  Object.defineProperty(window.HTMLElement.prototype, 'scrollHeight', { configurable: true, get() { return this === document.documentElement || this === document.body ? 18000 : this.clientHeight; } });
  window.HTMLElement.prototype.getBoundingClientRect = function () {
    const top = this.id === 'our-story' ? 1400 : this.classList.contains('about-practice') ? 2400 : this.classList.contains('about-experience-list') ? 5500 : 80;
    return new window.DOMRect(0, top - window.scrollY, this.clientWidth, this.clientHeight);
  };
  document.body.innerHTML = '<header class="header"></header><div id="test-root"></div>';
  require('tsx/cjs'); require.extensions['.css'] = () => {};
  const React = require('react'), { createRoot } = require('react-dom/client');
  const { gsap } = require('gsap'), { ScrollTrigger } = require('gsap/ScrollTrigger');
  const About = require('../src/app/about/page.tsx').default;
  const { act } = React, root = createRoot(document.getElementById('test-root'));
  const errors = [], originalError = console.error, originalWarn = console.warn;
  console.error = (...args) => { errors.push(args.map(String).join(' ')); originalError(...args); };
  console.warn = (...args) => { if (!String(args[0]).startsWith('Image with src')) originalWarn(...args); };
  const disable = () => ScrollTrigger.getAll().forEach(trigger => trigger.disable(false));
  try {
    await act(async () => { root.render(React.createElement(React.StrictMode, null, React.createElement(About))); });
    assert.equal(document.querySelectorAll('h1').length, 1);
    assert.equal(document.querySelector('h1').textContent, 'DanyalKhan.');
    assert.equal(document.querySelector('.about-founder-photo').getAttribute('alt'), 'Danyal Khan, founder and CEO of RevBoost');
    assert.equal(document.querySelectorAll('.about-discipline-scene').length, 3);
    assert.equal(document.querySelectorAll('.about-art-card').length, 6);
    assert.equal(document.querySelectorAll('.about-experience-row').length, 6);
    for (const anchor of document.querySelectorAll('.creative-about a[href^="#"]')) assert(document.getElementById(anchor.hash.slice(1)));
    console.log('PASS: founder portrait, three creative disciplines, six career chapters and valid story links');
    disable();
    const portrait = ScrollTrigger.getById('about-portrait').animation;
    const art = document.querySelector('.about-portrait-parallax');
    portrait.pause().progress(0); const initial = Number(gsap.getProperty(art, 'y'));
    portrait.progress(1); assert(Number(gsap.getProperty(art, 'y')) < initial - 50);
    portrait.progress(0); assert.equal(Number(gsap.getProperty(art, 'y')), initial);
    const statement = ScrollTrigger.getById('about-statement').animation;
    const word = document.querySelector('.about-statement-word');
    statement.pause().progress(0); assert(Number(gsap.getProperty(word, 'opacity')) < .3);
    statement.progress(1); assert.equal(Number(gsap.getProperty(word, 'opacity')), 1);
    const experience = ScrollTrigger.getById('about-experience').animation;
    experience.pause().progress(1); assert.equal(Number(gsap.getProperty(document.querySelector('.about-experience-line > span'), 'scaleY')), 1);
    console.log('PASS: portrait parallax reverses; biography words and the career line follow scroll');

    const chapters = ScrollTrigger.getById('about-disciplines').animation;
    const scenes = [...document.querySelectorAll('.about-discipline-scene')];
    const buttons = [...document.querySelectorAll('.about-practice-progress button')];
    for (const i of [0, 1, 2, 0]) {
      chapters.pause().seek('chapter-' + i, false);
      assert.equal(document.querySelector('.about-practice-progress button[aria-pressed="true"]'), buttons[i]);
      scenes.forEach((scene, j) => assert.equal(scene.inert, j !== i));
      assert.notEqual(scenes[i].style.visibility, 'hidden');
    }
    await act(async () => { buttons[2].focus(); buttons[2].click(); });
    assert.equal(document.activeElement, buttons[2]);
    assert.equal(buttons[2].getAttribute('aria-pressed'), 'true');
    assert.equal(chapters.time(), chapters.labels['chapter-2']);
    console.log('PASS: pinned Design → Motion → Digital sequence reverses, with accessible chapter buttons');

    const videos = [...document.querySelectorAll('.about-discipline-art video')];
    await act(async () => { for (const video of videos) visibility.get(video)([{ target: video, isIntersecting: true }]); });
    assert(videos.every(video => !playing.has(video)), 'Hidden chapters must not play previews even when their geometry intersects');
    await act(async () => { chapters.seek('chapter-1', false); await new Promise(resolve => setTimeout(resolve, 10)); });
    assert(videos.every(video => playing.has(video)));
    await act(async () => { document.querySelector('.about-intro-foot button').click(); });
    assert(videos.every(video => !playing.has(video)));
    document.querySelectorAll('.ambient-motion-toggle').forEach(button => assert.equal(button.getAttribute('aria-pressed'), 'true'));
    const float = gsap.getTweensOf('.about-role-anchor')[0];
    assert(float.paused());
    console.log('PASS: inactive chapters stop previews; shared pause controls stop floating labels and films');

    await act(async () => { document.querySelector('.about-intro-actions a[href="#our-story"]').click(); await new Promise(resolve => setTimeout(resolve, 1300)); });
    assert.equal(location.hash, '#our-story');
    assert.equal(document.activeElement, document.getElementById('our-story'));
    assert(Math.abs(window.scrollY - (1400 - 80 - 18)) < 4);
    console.log('PASS: smooth story links account for the header and transfer keyboard focus');

    window.happyDOM.settings.device.prefersReducedMotion = 'reduce';
    await act(async () => { gsap.matchMediaRefresh(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert(!document.querySelector('.pin-spacer'));
    assert(!document.querySelector('.about-practice-pinned'));
    assert(!document.querySelector('.about-statement-word'));
    scenes.forEach(scene => { assert(!scene.inert); assert.notEqual(scene.style.visibility, 'hidden'); });
    assert.equal(art.style.transform, '');
    window.happyDOM.setViewport({ width: 390, height: 844 });
    window.happyDOM.settings.device.prefersReducedMotion = 'no-preference';
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    assert(ScrollTrigger.getById('about-portrait'));
    assert(!ScrollTrigger.getById('about-disciplines'));
    assert(!document.querySelector('.pin-spacer'));
    scenes.forEach(scene => assert(!scene.inert));
    console.log('PASS: reduced motion and mobile restore all disciplines to readable document flow');

    await act(async () => { root.unmount(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert.equal(visibility.size, 0);
    assert(!document.querySelector('.pin-spacer'));
    assert(!document.documentElement.classList.contains('lenis'));
    assert(!document.documentElement.classList.contains('about-smooth-scroll'));
    assert.equal(errors.length, 0);
    console.log('PASS: Strict Mode and unmount remove pins, previews, split markup and smooth scrolling');
  } finally {
    await act(async () => { root.unmount(); }); console.error = originalError; console.warn = originalWarn;
    ScrollTrigger.killAll(); ScrollTrigger.disable(); gsap.ticker.sleep(); await window.happyDOM.close();
  }
}
main().catch(error => { console.error(error); process.exit(1); });
