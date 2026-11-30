// Actual-page integration checks. Happy DOM supplies deterministic geometry and
// media stubs; this does not replace a visual browser comparison with the video.
const assert = require('node:assert/strict');
async function main() {
  const { Window } = await import('happy-dom');
  const window = new Window({ url: 'http://127.0.0.1:3000/work', width: 1440, height: 900 });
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
  if (!document.fonts) { const fonts = new window.EventTarget(); fonts.ready = Promise.resolve(); fonts.status = 'loaded'; Object.defineProperty(document, 'fonts', { value: fonts }); }
  Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return innerWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { configurable: true, get() { return innerHeight - (innerWidth < 768 ? 64 : 80); } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return this.clientWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return this.classList.contains('header') ? 80 : this.clientHeight; } });
  Object.defineProperty(window.HTMLElement.prototype, 'scrollHeight', { configurable: true, get() { return this === document.documentElement || this === document.body ? 24000 : this.clientHeight; } });
  Object.defineProperty(window.HTMLElement.prototype, 'scrollWidth', { configurable: true, get() { return this.classList.contains('work-story-track') ? innerWidth * 4 : this.clientWidth; } });
  window.HTMLElement.prototype.getBoundingClientRect = function () {
    const top = this.id === 'projects' || this.classList.contains('work-collection-card') ? 12000 : this.classList.contains('work-story') ? 5000 : 80;
    return new window.DOMRect(0, top - window.scrollY, this.clientWidth, this.clientHeight);
  };
  document.body.innerHTML = '<header class="header"></header><div id="test-root"></div>';
  require('tsx/cjs'); require.extensions['.css'] = () => {};
  const React = require('react'), { createRoot } = require('react-dom/client');
  const { gsap } = require('gsap'), { ScrollTrigger } = require('gsap/ScrollTrigger');
  const Work = require('../src/app/work/page.tsx').default;
  const { workCollection } = require('../src/content/work-collection.ts');
  const { visibleProjects } = require('../src/content/work.ts');
  const { act } = React, root = createRoot(document.getElementById('test-root'));
  const errors = [], originalError = console.error, originalWarn = console.warn;
  console.error = (...args) => { errors.push(args.map(String).join(' ')); originalError(...args); };
  console.warn = (...args) => { if (!String(args[0]).startsWith('Image with src')) originalWarn(...args); };
  const disable = () => ScrollTrigger.getAll().forEach(trigger => trigger.disable(false));
  const choose = async name => { const button = [...document.querySelectorAll('.work-filter-bar button')].find(button => button.textContent.startsWith(name)); await act(async () => { button.click(); }); disable(); };
  try {
    await act(async () => { root.render(React.createElement(React.StrictMode, null, React.createElement(Work))); });
    assert.equal(document.querySelectorAll('.work-collection-card').length, workCollection(visibleProjects).length);
    assert.equal(document.querySelectorAll('.work-opening-card').length, 7);
    assert.equal(document.querySelectorAll('.work-opening video').length, 2);
    disable();
    const hero = ScrollTrigger.getById('work-opening').animation;
    const cards = [...document.querySelectorAll('.work-opening-card')];
    hero.pause().seek('fan');
    const initial = Number(gsap.getProperty(cards[0], 'x'));
    hero.seek('orbit');
    assert(Math.abs(Number(gsap.getProperty(cards[0], 'x')) - initial) > 50);
    assert.equal(Number(document.querySelector('.work-opening-viewport').style.getPropertyValue('--catalog-card-open')), 1);
    hero.seek('concept');
    assert.equal(document.querySelector('.work-concept-copy').style.visibility, 'inherit');
    hero.seek('product');
    assert.equal(document.querySelector('.work-product-scene').style.visibility, 'inherit');
    cards.forEach(card => assert(Number(gsap.getProperty(card, 'opacity')) < .01));
    hero.seek('fan');
    assert.equal(document.querySelector('.work-product-scene').style.visibility, 'hidden');
    assert.equal(Number(gsap.getProperty(cards[0], 'x')), initial);
    const story = ScrollTrigger.getById('work-story').animation;
    story.pause().progress(1);
    assert.equal(Number(gsap.getProperty(document.querySelector('.work-story-track'), 'x')), -innerWidth * 3);
    story.progress(0);
    assert.equal(Number(gsap.getProperty(document.querySelector('.work-story-track'), 'x')), 0);
    console.log('PASS: fan → orbit → concept → expanding project; dark horizontal story; reverse scrolling');

    const oldGridTriggers = ScrollTrigger.getAll().filter(trigger => trigger.trigger?.closest('.work-collection-grid'));
    await choose('Social Media');
    assert.equal(document.querySelectorAll('.work-collection-card').length, 18);
    assert.equal(new URLSearchParams(location.search).get('category'), 'Social Media');
    oldGridTriggers.forEach(trigger => assert(!ScrollTrigger.getAll().includes(trigger)));
    await choose('Web & Digital');
    assert.equal(document.querySelectorAll('.work-kind-website').length, 7);
    assert.equal(document.querySelectorAll('.work-collection-card').length, 7);
    await act(async () => { history.replaceState(null, '', '/work?category=Print+%26+Catalog'); window.dispatchEvent(new Event('popstate')); });
    assert.equal(document.querySelectorAll('.work-collection-card').length, 5);
    assert.equal(document.querySelectorAll('.work-kind-catalog').length, 3);
    for (const slug of ['taj-al-hayat-catalog', 'pioneer-catalog']) {
      assert(document.querySelector(`[data-work-id="project-${slug}"] a[href="/work/${slug}"]`));
    }
    console.log('PASS: mixed collection filters, URL restoration and replacement of old reveal triggers');

    await choose('Creative & Motion');
    assert.equal(document.querySelectorAll('.work-kind-animation').length, 8);
    const film = document.querySelector('.work-kind-animation a');
    const modified = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    await act(async () => { film.dispatchEvent(modified); });
    assert(!modified.defaultPrevented);
    await act(async () => { film.click(); await Promise.resolve(); });
    assert(document.querySelector('.work-film-dialog').open);
    assert(document.documentElement.classList.contains('lenis-stopped'));
    const player = document.querySelector('.work-film-dialog video');
    assert(player.controls && player.muted && playing.has(player));
    await act(async () => { player.dispatchEvent(new Event('error')); });
    assert(document.querySelector('.work-film-dialog [role="alert"]'));
    await act(async () => { document.querySelector('.work-film-dialog .motion-close').click(); await Promise.resolve(); });
    assert(!document.querySelector('.work-film-dialog').open);
    assert.equal(document.activeElement, film);
    assert.equal(document.body.style.overflow, '');
    assert(!document.documentElement.classList.contains('lenis-stopped'));
    assert(!playing.has(player));
    console.log('PASS: film playback, modified-click fallback, media errors, modal scroll locking and focus restoration');

    await choose('All');
    const previews = [...document.querySelectorAll('.work-opening video')];
    await act(async () => { for (const preview of previews) visibility.get(preview)([{ target: preview, isIntersecting: true }]); });
    assert(previews.every(preview => playing.has(preview)));
    await act(async () => { document.querySelector('.work-opening-controls button').click(); });
    assert(previews.every(preview => !playing.has(preview)));
    document.querySelectorAll('.ambient-motion-toggle').forEach(button => assert.equal(button.getAttribute('aria-pressed'), 'true'));
    console.log('PASS: synchronized pause controls stop the title animation and both film previews');

    const target = document.getElementById('projects');
    const expected = 12000 - 80 - 18;
    await act(async () => { document.querySelector('.work-opening-copy a[href="#projects"]').click(); await new Promise(resolve => setTimeout(resolve, 1600)); });
    assert.equal(location.hash, '#projects');
    assert(Math.abs(window.scrollY - expected) < 4, 'Browse collection must skip every pinned scene');
    assert.equal(document.activeElement, target);
    console.log('PASS: collection links bypass pinned scenes and restore keyboard focus');

    window.happyDOM.settings.device.prefersReducedMotion = 'reduce';
    await act(async () => { gsap.matchMediaRefresh(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert(!document.querySelector('.work-has-motion'));
    assert(!document.querySelector('.pin-spacer'));
    assert(document.querySelector('.work-product-scene').style.visibility !== 'hidden');
    assert(document.querySelectorAll('.work-collection-card').length > 0);
    window.happyDOM.setViewport({ width: 390, height: 844 });
    window.happyDOM.settings.device.prefersReducedMotion = 'no-preference';
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    disable();
    const mobile = ScrollTrigger.getById('work-opening').animation;
    mobile.pause().seek('fan');
    const firstX = Number(gsap.getProperty(cards[0], 'x')), lastX = Number(gsap.getProperty(cards.at(-1), 'x'));
    assert(Math.abs(firstX + lastX) < 1 && lastX - firstX < 300);
    console.log('PASS: reduced-motion static layout and centered mobile choreography');

    await act(async () => { root.unmount(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert(!document.querySelector('.pin-spacer'));
    assert(!document.documentElement.classList.contains('lenis'));
    assert(!document.documentElement.classList.contains('work-smooth-scroll'));
    assert.equal(errors.length, 0);
    console.log('PASS: Strict Mode and unmount cleanup');
  } finally {
    await act(async () => { root.unmount(); }); console.error = originalError; console.warn = originalWarn;
    ScrollTrigger.killAll(); ScrollTrigger.disable(); gsap.ticker.sleep(); await window.happyDOM.close();
  }
}
main().catch(error => { console.error(error); process.exit(1); });
