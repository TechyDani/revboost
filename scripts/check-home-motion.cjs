// DOM integration checks for the actual homepage. This checks choreography and
// lifecycle, not visual fidelity; Happy DOM does not implement a layout engine.
const assert = require('node:assert/strict');

async function main() {
  const { Window } = await import('happy-dom');
  const window = new Window({ url: 'http://127.0.0.1:3000/', width: 1440, height: 900 });
  for (const name of ['window', 'Window', 'document', 'navigator', 'HTMLElement', 'Element', 'SVGElement', 'Node', 'NodeList', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Image', 'DOMRect', 'Event', 'MouseEvent', 'KeyboardEvent', 'history', 'location']) {
    Object.defineProperty(globalThis, name, { configurable: true, value: name === 'window' ? window : window[name] });
  }
  for (const name of ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'matchMedia', 'scrollTo']) globalThis[name] = window[name].bind(window);
  for (const name of ['innerWidth', 'innerHeight', 'pageXOffset', 'pageYOffset']) Object.defineProperty(globalThis, name, { configurable: true, get: () => window[name] });
  globalThis.self = window;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  // Drive viewport visibility explicitly; this DOM harness has no layout engine.
  const visibility = new Map();
  const playing = new Set();
  Object.defineProperty(globalThis, 'IntersectionObserver', { configurable: true, value: class extends window.IntersectionObserver {
    constructor(callback, options) { super(callback, options); this.callback = callback; }
    observe(target) { const notify = entries => this.callback(entries, this); notify.observer = this; visibility.set(target, notify); super.observe(target); }
    disconnect() { for (const [target, callback] of visibility) { if (this === callback.observer) visibility.delete(target); } super.disconnect(); }
  } });
  window.HTMLMediaElement.prototype.play = function () { playing.add(this); return Promise.resolve(); };
  window.HTMLMediaElement.prototype.pause = function () { playing.delete(this); };
  if (!document.fonts) { const fonts = new window.EventTarget(); fonts.ready = Promise.resolve(); fonts.status = 'loaded'; Object.defineProperty(document, 'fonts', { value: fonts }); }

  // Give animation geometry deterministic viewport dimensions. Assertions below
  // concern real GSAP transforms and real React interactions, not screenshot layout.
  Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return this.classList.contains('service-folder') ? 560 : innerWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { configurable: true, get() { return innerHeight - (innerWidth < 768 ? 76 : 100); } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return this.clientWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return this.classList.contains('header-home') ? (innerWidth < 768 ? 76 : 100) : this.classList.contains('home-services') ? 580 : this.clientHeight; } });
  Object.defineProperty(window.HTMLElement.prototype, 'scrollHeight', { configurable: true, get() { return this === document.documentElement || this === document.body ? 24000 : this.clientHeight; } });
  window.HTMLElement.prototype.getBoundingClientRect = function () {
    const top = this.classList.contains('hero-scroll-scene') ? 100 : 0;
    return new window.DOMRect(0, top - window.scrollY, this.clientWidth, this.clientHeight);
  };
  document.body.innerHTML = '<header class="header-home"></header><div id="test-root"></div>';
  require('tsx/cjs');
  require.extensions['.css'] = () => {};
  const React = require('react');
  const { createRoot } = require('react-dom/client');
  const { gsap } = require('gsap');
  const { ScrollTrigger } = require('gsap/ScrollTrigger');
  const Home = require('../src/app/page.tsx').default;
  const { act } = React;
  const root = createRoot(document.getElementById('test-root'));
  const failures = [];
  const originalError = console.error;
  const originalWarn = console.warn;
  // Next/Image's layout warnings require a real layout engine, which this test does not supply.
  console.warn = (...args) => { if (!String(args[0]).startsWith('Image with src')) originalWarn(...args); };
  console.error = (...args) => { failures.push(args.map(String).join(' ')); originalError(...args); };
  const pauseTriggers = () => ScrollTrigger.getAll().forEach(trigger => trigger.disable(false));
  try {
    await act(async () => { root.render(React.createElement(React.StrictMode, null, React.createElement(Home))); });
    assert(document.querySelector('.has-scroll-motion'), 'Normal motion should activate the animation controller');
    for (const id of ['home-hero-journey', 'home-manifesto', 'home-service-folder', 'home-ribbon', 'home-mosaic', 'home-banner']) assert(ScrollTrigger.getById(id), `Missing scroll sequence: ${id}`);
    pauseTriggers();
    const hero = ScrollTrigger.getById('home-hero-journey').animation;
    hero.pause().seek(0);
    const cards = [...document.querySelectorAll('.gallery-card')];
    assert.equal(cards.length, 8, 'The hero should retain every original card and add a second film');
    const kinds = cards.map(card => card.dataset.artworkKind);
    assert.deepEqual(Object.fromEntries(['post', 'website', 'catalog', 'animation'].map(kind => [kind, kinds.filter(value => value === kind).length])), { post: 3, website: 2, catalog: 1, animation: 2 });
    const previews = [...document.querySelectorAll('.gallery-card video')];
    assert.equal(previews.length, 2);
    assert.equal(new Set(previews.map(video => video.src)).size, 2, 'The two films must be distinct');
    for (const preview of previews) {
      assert(preview.muted && preview.loop && preview.preload === 'none', 'Hero films must be muted, looping and defer loading');
      await act(async () => { visibility.get(preview)([{ target: preview, isIntersecting: true }]); });
      assert(playing.has(preview), 'Visible animation should play');
      await act(async () => { visibility.get(preview)([{ target: preview, isIntersecting: false }]); });
      assert(!playing.has(preview), 'Offscreen animation should pause');
      await act(async () => { visibility.get(preview)([{ target: preview, isIntersecting: true }]); });
    }
    console.log('PASS: mixed hero retains its artwork and plays two distinct, visible-only animations');
    const viewport = document.querySelector('.hero-scroll-viewport');
    const catalog = document.querySelector('.gallery-card[data-artwork-kind="catalog"]');
    assert(catalog.querySelector('.catalog-cover img') && catalog.querySelector('.catalog-spread img'));
    const catalogFanX = Number(gsap.getProperty(catalog, 'x'));
    hero.seek(.7);
    assert(Number(viewport.style.getPropertyValue('--catalog-card-open')) > 0 && Number(viewport.style.getPropertyValue('--catalog-card-open')) < 1, 'The catalogue cover must open progressively with scroll');
    hero.seek('stack');
    assert(Math.abs(Number(gsap.getProperty(catalog, 'x')) - catalogFanX) > 30, 'The catalogue must travel with the fan into the stack');
    assert.equal(Number(viewport.style.getPropertyValue('--catalog-card-open')), 1);
    cards.forEach(card => assert(Math.abs(Number(gsap.getProperty(card, 'x'))) < 1, 'The fan must gather into a single stack'));
    hero.seek('cascade');
    assert(Number(gsap.getProperty(cards[0], 'x')) < Number(gsap.getProperty(cards.at(-1), 'x')), 'The stack must fan diagonally in document order');
    assert(Number(gsap.getProperty(cards[0], 'y')) < Number(gsap.getProperty(cards.at(-1), 'y')), 'The diagonal cascade needs increasing vertical positions');
    assert.equal(Number(viewport.style.getPropertyValue('--catalog-card-open')), 0);
    hero.seek('feature');
    assert.equal(document.querySelector('.hero-feature-panel').style.visibility, 'inherit', 'Featured work should be revealed after the handoff');
    cards.forEach(card => assert(Number(gsap.getProperty(card, 'opacity')) < .01, 'Opening cards should clear the featured artwork'));
    hero.seek(0);
    assert(Number(gsap.getProperty(cards[0], 'x')) < 0 && Number(gsap.getProperty(cards.at(-1), 'x')) > 0, 'Reverse scrubbing should restore the opening fan');
    assert.equal(Number(viewport.style.getPropertyValue('--catalog-card-open')), 0);
    assert.equal(Number(gsap.getProperty(catalog, 'x')), catalogFanX, 'Reverse scrolling must restore the catalogue position');
    assert.equal(document.querySelector('.hero-feature-panel').style.visibility, 'hidden', 'Reverse scrubbing should hide the feature panel');
    console.log('PASS: fan → stack → diagonal cascade → feature, and reverse scrubbing');

    const workLink = document.querySelector('.gallery-hero-bottom a[href="#selected-work"]');
    const heroTrigger = ScrollTrigger.getById('home-hero-journey');
    const expectedScroll = heroTrigger.labelToScroll('feature');
    heroTrigger.enable(false, false);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    await act(async () => {
      workLink.dispatchEvent(click);
      await new Promise(resolve => setTimeout(resolve, 1900));
    });
    assert(click.defaultPrevented, 'Pinned-section links need to use the timeline destination');
    assert.equal(location.hash, '#selected-work');
    assert(Math.abs(window.scrollY - expectedScroll) < 3, 'Selected work must scroll to its reveal rather than the hidden panel at the top');
    assert.equal(document.activeElement.id, 'selected-work', 'Anchor navigation must move keyboard focus');
    heroTrigger.disable(false);
    console.log('PASS: selected-work anchor maps to the visible timeline state and preserves keyboard focus');

    await act(async () => { document.querySelector('.featured-controls [aria-label="Next project"]').click(); });
    assert(document.querySelector('.featured-stage-social'), 'Social artwork should follow the opening website');
    await act(async () => { document.querySelector('.featured-controls [aria-label="Next project"]').click(); });
    assert(document.querySelector('.featured-stage-catalog'), 'Catalogue artwork should be available immediately after social work');
    assert(document.querySelector('.featured-stage-catalog .catalog-artwork-featured .catalog-cover'));
    hero.seek(4.2);
    const featureStart = Number(viewport.style.getPropertyValue('--catalog-feature-open'));
    hero.seek(4.9);
    assert(Number(viewport.style.getPropertyValue('--catalog-feature-open')) > featureStart, 'The newly selected catalogue must inherit live scroll progress');
    hero.seek(4.2);
    assert.equal(Number(viewport.style.getPropertyValue('--catalog-feature-open')), featureStart, 'The featured catalogue must reverse with scrolling');
    hero.seek('feature');
    console.log('PASS: catalogue cover, stack travel and featured-page reveal scrub forwards and backwards');
    console.log('PASS: featured projects alternate disciplines and keep carousel controls working');

    const dialog = document.querySelector('.motion-dialog');
    await act(async () => { dialog.setAttribute('open', ''); await Promise.resolve(); });
    assert(document.documentElement.classList.contains('lenis-stopped'), 'An open film dialog must stop background smooth scrolling');
    await act(async () => { dialog.removeAttribute('open'); await Promise.resolve(); });
    assert(!document.documentElement.classList.contains('lenis-stopped'), 'Closing the dialog must restore scrolling');
    console.log('PASS: modal playback stops and restores background scrolling');


    const brand = document.getElementById('service-tab-brand');
    await act(async () => { brand.click(); });
    assert.equal(brand.getAttribute('aria-selected'), 'true');
    assert.equal(document.querySelectorAll('#service-panel-brand .folder-artwork-card').length, 6);
    assert(document.getElementById('service-panel-marketing').hidden);
    await act(async () => { brand.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); });
    assert.equal(document.getElementById('service-tab-marketing').getAttribute('aria-selected'), 'true');
    console.log('PASS: service tabs remain interactive after folder animation, including keyboard navigation');

    const decorativeLoops = [...document.querySelectorAll('.ribbon-track, .home-banner-marquee-track')].flatMap(target => gsap.getTweensOf(target)).filter(tween => tween.repeat() === -1);
    decorativeLoops.forEach(tween => tween.play());
    await act(async () => { document.querySelector('.ambient-motion-toggle').click(); });
    assert(decorativeLoops.length >= 3 && decorativeLoops.every(tween => tween.paused()), 'Pause must stop every decorative loop');
    document.querySelectorAll('.ambient-motion-toggle').forEach(button => assert.equal(button.getAttribute('aria-pressed'), 'true'));
    assert(previews.every(preview => !playing.has(preview)), 'Ambient pause must stop both hero films');
    console.log('PASS: ambient motion pause controls stay synchronized');

    window.happyDOM.settings.device.prefersReducedMotion = 'reduce';
    await act(async () => { gsap.matchMediaRefresh(); });
    assert(!document.querySelector('.has-scroll-motion'), 'Reduced motion must remove pinned animation mode');
    assert.equal(ScrollTrigger.getAll().length, 0, 'Reduced motion must clean up all scroll triggers');
    assert(document.querySelector('#selected-work a'), 'Featured work remains available without motion');
    assert(!document.querySelector('.pin-spacer'), 'Reduced motion must remove pin spacers');
    assert.equal(viewport.style.getPropertyValue('--catalog-card-open'), '', 'Reduced motion must restore the static catalogue cover');
    console.log('PASS: live reduced-motion changes restore a readable, unpinned page');

    window.happyDOM.settings.device.prefersReducedMotion = 'no-preference';
    window.happyDOM.setViewport({ width: 390, height: 844 });
    await act(async () => { gsap.matchMediaRefresh(); });
    assert(document.querySelector('.has-scroll-motion'));
    assert(ScrollTrigger.getById('home-hero-journey'));
    pauseTriggers();
    const mobileHero = ScrollTrigger.getById('home-hero-journey').animation;
    mobileHero.pause().seek('cascade');
    const firstX = Number(gsap.getProperty(document.querySelector('.gallery-card-0'), 'x'));
    const lastX = Number(gsap.getProperty(cards.at(-1), 'x'));
    assert(lastX - firstX < 200, 'Mobile cascade should stay inside the narrow viewport');
    mobileHero.seek(0);
    assert(Math.abs(Number(gsap.getProperty(cards[0], 'x')) + Number(gsap.getProperty(cards.at(-1), 'x'))) < 1, 'An even-sized fan must stay centered on mobile');
    console.log('PASS: mobile choreography adapts its travel distances');

    // Exercise smaller cards with the actual GSAP fan transforms. Their rotated
    // bounds must stay inside the dedicated artwork row (70% card-height cap).
    const elementProto = window.HTMLElement.prototype;
    const originalWidth = Object.getOwnPropertyDescriptor(elementProto, 'clientWidth').get;
    const originalHeight = Object.getOwnPropertyDescriptor(elementProto, 'clientHeight').get;
    Object.defineProperty(elementProto, 'clientWidth', { configurable: true, get() { return this.classList.contains('gallery-card') ? 98 : originalWidth.call(this); } });
    Object.defineProperty(elementProto, 'clientHeight', { configurable: true, get() { return this.classList.contains('gallery-card') ? 128 : originalHeight.call(this); } });
    window.happyDOM.setViewport({ width: 1280, height: 640 });
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    pauseTriggers();
    ScrollTrigger.getById('home-hero-journey').animation.pause().seek('fan');
    const rowHeight = 128 / .7;
    for (const card of cards) {
      const radians = Number(gsap.getProperty(card, 'rotation')) * Math.PI / 180;
      const y = Number(gsap.getProperty(card, 'y'));
      const top = rowHeight / 2 - 128 * .64 + y + 128 * .65 - 128 * .65 * Math.cos(radians) - 49 * Math.abs(Math.sin(radians));
      const bottom = rowHeight / 2 - 128 * .64 + y + 128 * .65 + 128 * .35 * Math.cos(radians) + 49 * Math.abs(Math.sin(radians));
      assert(top >= 0 && bottom < rowHeight, 'Rotated fan cards must stay inside the artwork row, before its bottom margin and the copy row');
    }
    console.log('PASS: compact fan scales its spread and leaves clearance above the hero copy');

    window.happyDOM.setViewport({ width: 844, height: 480 });
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    assert(!document.querySelector('.has-scroll-motion'));
    assert(!document.querySelector('.pin-spacer'));
    assert.equal(document.querySelectorAll('.gallery-card').length, 8);
    assert.notEqual(document.querySelector('.gallery-hero-bottom').style.visibility, 'hidden');
    console.log('PASS: short landscape viewports retain the artwork and copy in unpinned document flow');

    window.happyDOM.setViewport({ width: 1440, height: 900 });
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    assert(ScrollTrigger.getById('home-hero-journey'));

    await act(async () => { root.unmount(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert(!document.querySelector('.pin-spacer'));
    assert(!document.documentElement.classList.contains('home-smooth-scroll'));
    assert(!document.documentElement.classList.contains('lenis'));
    assert.equal(failures.length, 0, 'The page should not log React or runtime errors');
    console.log('PASS: Strict Mode and unmount cleanup remove pins, smooth scrolling and animation listeners');
  } finally {
    await act(async () => { root.unmount(); });
    console.error = originalError;
    console.warn = originalWarn;
    ScrollTrigger.killAll();
    ScrollTrigger.disable();
    gsap.ticker.sleep();
    await window.happyDOM.close();
  }
}
main().catch(error => { console.error(error); process.exit(1); });
