// Integration checks for the actual services page. Geometry is deterministic;
// this DOM harness checks behavior and cleanup, not visual layout or pixels.
const assert = require('node:assert/strict');
async function main() {
  const { Window } = await import('happy-dom');
  const window = new Window({ url: 'http://127.0.0.1:3000/services', width: 1440, height: 900 });
  for (const name of ['window', 'Window', 'document', 'navigator', 'HTMLElement', 'Element', 'SVGElement', 'Node', 'NodeList', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Image', 'DOMRect', 'Event', 'history', 'location']) Object.defineProperty(globalThis, name, { configurable: true, value: name === 'window' ? window : window[name] });
  for (const name of ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'matchMedia']) globalThis[name] = window[name].bind(window);
  for (const name of ['innerWidth', 'innerHeight', 'pageXOffset', 'pageYOffset']) Object.defineProperty(globalThis, name, { configurable: true, get: () => window[name] });
  globalThis.self = window;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const observed = new Map();
  Object.defineProperty(globalThis, 'IntersectionObserver', { configurable: true, value: class extends window.IntersectionObserver {
    constructor(callback, options) { super(callback, options); this.callback = callback; }
    observe(target) { const notify = entries => this.callback(entries, this); notify.observer = this; observed.set(target, notify); }
    disconnect() { for (const [target, notify] of observed) if (notify.observer === this) observed.delete(target); super.disconnect(); }
  } });
  Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return 1200; } });
  Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { configurable: true, get() { return 600; } });
  window.HTMLElement.prototype.getBoundingClientRect = function () { return new window.DOMRect(0, 100, 1200, 600); };
  require('tsx/cjs');
  require.extensions['.css'] = () => {};
  const React = require('react');
  const { createRoot } = require('react-dom/client');
  const { gsap } = require('gsap');
  const { ScrollTrigger } = require('gsap/ScrollTrigger');
  const Services = require('../src/app/services/page.tsx').default;
  const { services } = require('../src/content/services.ts');
  const { act } = React;
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  const errors = [];
  const originalError = console.error;
  const originalWarn = console.warn;
  console.error = (...args) => { errors.push(args.map(String).join(' ')); originalError(...args); };
  console.warn = (...args) => { if (!String(args[0]).startsWith('Image with src')) originalWarn(...args); };
  try {
    await act(async () => { root.render(React.createElement(React.StrictMode, null, React.createElement(Services))); });
    assert.equal(document.querySelectorAll('.services-offering').length, 8);
    for (const service of services) assert(document.querySelector(`.services-offering h3 a[href="/services/${service.slug}"]`), service.slug);
    for (const group of ['brand', 'marketing', 'technology']) {
      assert.equal(document.querySelectorAll(`#${group}`).length, 1);
      assert(document.querySelector(`.services-directory-nav a[href="#${group}"]`));
    }
    for (const anchor of document.querySelectorAll('.creative-services a[href^="#"]')) assert(document.getElementById(anchor.getAttribute('href').slice(1)));
    assert.equal(document.querySelectorAll('.services-hero-gallery .services-artwork').length, 6);
    assert.equal(document.querySelectorAll('.services-faq details').length, 3);
    assert.equal(document.querySelectorAll('.services-pairing').length, 3);
    console.log('PASS: all eight services, discipline anchors, artwork links, combinations and FAQs are available');

    const marketing = document.getElementById('marketing');
    await act(async () => { observed.get(marketing)([{ target: marketing, isIntersecting: true, boundingClientRect: { top: 150 } }]); });
    assert.equal(document.querySelector('.services-directory-nav a[aria-current="location"]').hash, '#marketing');
    const technology = document.getElementById('technology');
    await act(async () => { observed.get(technology)([{ target: technology, isIntersecting: true, boundingClientRect: { top: 150 } }]); });
    assert.equal(document.querySelector('.services-directory-nav a[aria-current="location"]').hash, '#technology');
    console.log('PASS: discipline navigation follows the chapter in view');

    const scroll = ScrollTrigger.getById('services-artwork');
    assert(scroll);
    ScrollTrigger.getAll().forEach(trigger => trigger.disable(false));
    scroll.animation.pause().progress(0);
    const art = document.querySelector('.services-hero-art');
    const initialY = Number(gsap.getProperty(art, 'y'));
    scroll.animation.progress(1);
    assert.notEqual(Number(gsap.getProperty(art, 'y')), initialY);
    scroll.animation.progress(0);
    assert.equal(Number(gsap.getProperty(art, 'y')), initialY);
    console.log('PASS: artwork parallax follows scroll and reverses');

    window.happyDOM.settings.device.prefersReducedMotion = 'reduce';
    await act(async () => { gsap.matchMediaRefresh(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert.equal(art.style.transform, '');
    assert.equal(document.querySelector('.services-offering').style.opacity, '');
    assert.equal(document.querySelectorAll('.services-offering').length, 8);
    window.happyDOM.setViewport({ width: 390, height: 844 });
    window.happyDOM.settings.device.prefersReducedMotion = 'no-preference';
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    assert(ScrollTrigger.getById('services-artwork'), 'Mobile should restore the artwork scroll controller');
    console.log('PASS: reduced motion restores readable content; motion can restart at mobile widths');

    await act(async () => { root.unmount(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert.equal(observed.size, 0);
    assert.equal(errors.length, 0);
    console.log('PASS: Strict Mode and unmount clean up animations and navigation observers');
  } finally {
    await act(async () => { root.unmount(); });
    console.error = originalError; console.warn = originalWarn;
    ScrollTrigger.killAll(); ScrollTrigger.disable(); gsap.ticker.sleep();
    await window.happyDOM.close();
  }
}
main().catch(error => { console.error(error); process.exit(1); });
