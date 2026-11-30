// Tests the actual Contact page with deterministic geometry and mocked delivery.
// No email is sent. DOM behavior checks do not replace rendered visual review.
const assert = require('node:assert/strict');
async function main() {
  const { Window } = await import('happy-dom');
  const window = new Window({ url: 'http://127.0.0.1:3000/contact?service=website-development', width: 1440, height: 900 });
  for (const name of ['window', 'Window', 'document', 'navigator', 'HTMLElement', 'Element', 'SVGElement', 'Node', 'NodeList', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Image', 'DOMRect', 'Event', 'MouseEvent', 'FormData', 'history', 'location']) Object.defineProperty(globalThis, name, { configurable: true, value: name === 'window' ? window : window[name] });
  for (const name of ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'matchMedia', 'scrollTo']) globalThis[name] = window[name].bind(window);
  for (const name of ['innerWidth', 'innerHeight', 'pageXOffset', 'pageYOffset']) Object.defineProperty(globalThis, name, { configurable: true, get: () => window[name] });
  globalThis.self = window; globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  if (!document.fonts) { const fonts = new window.EventTarget(); fonts.ready = Promise.resolve(); Object.defineProperty(document, 'fonts', { value: fonts }); }
  Object.defineProperty(window.HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return innerWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', { configurable: true, get() { return innerHeight - (innerWidth < 768 ? 64 : 80); } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return this.clientWidth; } });
  Object.defineProperty(window.HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return this.classList.contains('header') ? 80 : this.clientHeight; } });
  Object.defineProperty(window.HTMLElement.prototype, 'scrollHeight', { configurable: true, get() { return this === document.documentElement || this === document.body ? 16000 : this.clientHeight; } });
  window.HTMLElement.prototype.getBoundingClientRect = function () {
    const top = this.id === 'project-enquiry' || this.matches('input, textarea, select, .form-error-summary, .email-fallback') ? 1400 : this.classList.contains('contact-next') ? 3200 : 80;
    return new window.DOMRect(0, top - window.scrollY, this.clientWidth, this.clientHeight);
  };
  document.body.innerHTML = '<header class="header"></header><div id="test-root"></div>';
  require('tsx/cjs'); require.extensions['.css'] = () => {};
  const React = require('react'), { createRoot } = require('react-dom/client');
  const { gsap } = require('gsap'), { ScrollTrigger } = require('gsap/ScrollTrigger');
  const Contact = require('../src/app/contact/page.tsx').default;
  const { serviceOptions } = require('../src/content/enquiry.ts');
  const { act } = React, root = createRoot(document.getElementById('test-root'));
  const errors = [], originalError = console.error, originalFetch = globalThis.fetch;
  console.error = (...args) => { errors.push(args.map(String).join(' ')); originalError(...args); };
  const calls = [], redirects = [];
  let respond = async () => new Response(JSON.stringify({ error: 'Not configured in this test' }), { status: 503 });
  globalThis.fetch = async (url, options) => { assert.equal(url, '/api/enquiry'); calls.push({ url, ...options }); return respond(); };
  window.location.replace = url => redirects.push(url);
  const disable = () => ScrollTrigger.getAll().forEach(trigger => trigger.disable(false));
  const form = () => document.getElementById('project-enquiry');
  const submit = () => act(async () => { form().dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); await new Promise(resolve => setTimeout(resolve, 10)); });
  const fill = async (id, value) => {
    const field = document.getElementById(id);
    const prototype = field.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : field.tagName === 'SELECT' ? window.HTMLSelectElement.prototype : window.HTMLInputElement.prototype;
    await act(async () => { Object.getOwnPropertyDescriptor(prototype, 'value').set.call(field, value); field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); });
  };
  try {
    await act(async () => { root.render(React.createElement(React.StrictMode, null, React.createElement(Contact))); });
    assert.equal(document.querySelectorAll('h1').length, 1);
    assert.equal(document.querySelectorAll('form').length, 1);
    assert.equal(document.getElementById('service').value, 'website-development');
    assert.equal(document.querySelectorAll('#service option').length, serviceOptions.length + 1);
    assert.equal(document.querySelectorAll('.contact-next-grid > article').length, 3);
    assert.equal(document.querySelectorAll('.contact-questions details').length, 3);
    for (const anchor of document.querySelectorAll('.creative-contact a[href^="#"]')) assert(document.getElementById(anchor.hash.slice(1)));
    assert(!document.querySelector('.pin-spacer'));
    disable();
    console.log('PASS: project form, service preselection, email links, next steps and FAQs are available without pins');

    const letter = ScrollTrigger.getById('contact-letter').animation;
    const note = document.querySelector('.contact-letter');
    letter.pause().progress(0); const initial = Number(gsap.getProperty(note, 'y'));
    letter.progress(1); assert(Number(gsap.getProperty(note, 'y')) < initial - 40);
    letter.progress(0); assert.equal(Number(gsap.getProperty(note, 'y')), initial);
    const line = ScrollTrigger.getById('contact-next-line').animation;
    line.pause().progress(1); assert.equal(Number(gsap.getProperty(document.querySelector('.contact-next-line > span'), 'scaleX')), 1);
    line.progress(0); assert.equal(Number(gsap.getProperty(document.querySelector('.contact-next-line > span'), 'scaleX')), 0);
    await act(async () => { document.querySelector('.ambient-motion-toggle').click(); });
    assert(gsap.getById('contact-float').paused());
    assert.equal(document.querySelector('.ambient-motion-toggle').getAttribute('aria-pressed'), 'true');
    console.log('PASS: letter parallax and progress line reverse with scroll; decorative motion pauses');

    await act(async () => { document.querySelector('.contact-hero-copy a[href="#project-enquiry"]').click(); await new Promise(resolve => setTimeout(resolve, 1200)); });
    assert.equal(document.activeElement, form());
    assert.equal(location.hash, '#project-enquiry');
    assert(Math.abs(window.scrollY - (1400 - 80 - 18)) < 4);
    await submit();
    assert.equal(calls.length, 0);
    assert.equal(document.activeElement, document.querySelector('.form-error-summary'));
    assert(document.getElementById('name').getAttribute('aria-invalid') === 'true');
    await act(async () => { document.querySelector('.form-error-summary a[href="#email"]').click(); await new Promise(resolve => setTimeout(resolve, 1200)); });
    assert.equal(document.activeElement, document.getElementById('email'));
    assert(!document.getElementById('email').hasAttribute('tabindex'));
    console.log('PASS: enquiry links reach the form; validation focuses the summary and preserves field tab order');

    await fill('name', 'Contact Test'); await fill('email', 'contact-test@example.com');
    await fill('brief', 'A sample project brief for testing the new contact page without sending mail.');
    document.querySelector('.optional-details').open = true;
    await fill('currency', 'USD'); await fill('budget', 'Not sure yet');
    await fill('website', 'invalid-url');
    await submit(); assert.equal(calls.length, 0); assert(document.getElementById('website-error'));
    await fill('website', 'https://example.com');
    await submit();
    assert.equal(calls.length, 1);
    const body = JSON.parse(calls[0].body);
    assert.equal(body.name, 'Contact Test'); assert.equal(body.service, 'website-development'); assert.equal(body.currency, 'USD');
    assert.equal(document.activeElement, document.querySelector('.email-fallback'));
    assert.equal(document.getElementById('name').value, 'Contact Test');
    const draft = new URL(document.querySelector('.email-fallback a').href);
    assert.equal(draft.protocol, 'mailto:'); assert.equal(draft.pathname, 'info@revboost.com');
    assert(draft.searchParams.get('body').includes('Contact Test'));
    assert(draft.searchParams.get('body').includes('A sample project brief'));
    console.log('PASS: client validation, optional fields and email fallback preserve the complete brief');

    respond = async () => new Response(JSON.stringify({ errors: { brief: 'Please clarify your brief.' } }), { status: 422 });
    await submit(); assert.equal(document.activeElement, document.querySelector('.form-error-summary'));
    assert.equal(document.getElementById('brief-error').textContent, 'Please clarify your brief.');
    respond = async () => new Response('{}', { status: 429 });
    await submit(); assert(document.querySelector('.email-fallback').textContent.includes('wait a moment'));
    respond = async () => { throw new Error('Simulated offline connection'); };
    await submit(); assert(document.querySelector('.email-fallback').textContent.includes('couldn’t be sent'));
    let resolve;
    respond = () => new Promise(done => { resolve = done; });
    await submit(); assert(document.querySelector('.form-submit').disabled);
    assert.equal(document.querySelector('.form-submit').textContent, 'Sending…');
    await act(async () => { resolve(new Response(JSON.stringify({ accepted: true }), { status: 200 })); await new Promise(done => setTimeout(done, 10)); });
    assert.deepEqual(redirects, ['http://127.0.0.1:3000/contact/thank-you']);
    assert(calls.every(call => JSON.parse(call.body).submissionId === body.submissionId));
    console.log('PASS: server validation, rate limits, offline fallback, pending state and confirmed-success redirect; no mail sent');

    await act(async () => { document.body.style.overflow = 'hidden'; await new Promise(resolve => setTimeout(resolve, 10)); });
    assert(document.documentElement.classList.contains('lenis-stopped'));
    await act(async () => { document.body.style.overflow = ''; await new Promise(resolve => setTimeout(resolve, 10)); });
    assert(!document.documentElement.classList.contains('lenis-stopped'));
    window.happyDOM.settings.device.prefersReducedMotion = 'reduce';
    await act(async () => { gsap.matchMediaRefresh(); });
    assert.equal(ScrollTrigger.getAll().length, 0);
    assert(!document.querySelector('.contact-title-word'));
    assert(!document.documentElement.classList.contains('lenis'));
    assert.equal(note.style.transform, '');
    assert.equal(document.getElementById('name').value, 'Contact Test');
    assert.equal(document.getElementById('brief').value, body.brief);
    window.happyDOM.setViewport({ width: 390, height: 844 });
    window.happyDOM.settings.device.prefersReducedMotion = 'no-preference';
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 30)); gsap.matchMediaRefresh(); });
    assert(ScrollTrigger.getById('contact-letter')); assert(!document.querySelector('.pin-spacer'));
    assert.equal(document.getElementById('name').value, 'Contact Test');
    console.log('PASS: menu scroll locking, reduced motion and mobile preserve the form and its values');
    await act(async () => { root.unmount(); });
    assert.equal(ScrollTrigger.getAll().length, 0); assert(!gsap.getById('contact-float'));
    assert(!document.documentElement.classList.contains('lenis'));
    assert(!document.documentElement.classList.contains('contact-smooth-scroll'));
    assert.equal(errors.length, 0);
    console.log('PASS: Strict Mode and unmount clean up motion, split markup and smooth scrolling');
  } finally {
    await act(async () => { root.unmount(); }); console.error = originalError; globalThis.fetch = originalFetch;
    ScrollTrigger.killAll(); ScrollTrigger.disable(); gsap.ticker.sleep(); await window.happyDOM.close();
  }
}
main().catch(error => { console.error(error); process.exit(1); });
