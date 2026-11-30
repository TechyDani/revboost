'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { AmbientMotionProvider } from '@/components/home-motion';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
type AmbientLoop = { tween: gsap.core.Tween; trigger: ScrollTrigger };

export default function ContactMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const loops = useRef<AmbientLoop[]>([]);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
    const update = () => loops.current.forEach(({ tween, trigger }) => tween.paused(pausedRef.current || !trigger.isActive || document.hidden));
    update(); document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [paused]);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia(element);
    media.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px)' }, context => {
      if (!context.conditions?.motion) return;
      const mobile = !!context.conditions.mobile;
      const all = (selector: string) => Array.from(element.querySelectorAll<HTMLElement>(selector));
      const header = () => document.querySelector<HTMLElement>('.header')?.offsetHeight || (mobile ? 64 : 80);
      let disposed = false;
      loops.current = [];
      document.documentElement.classList.add('contact-smooth-scroll');
      const lenis = new Lenis({ lerp: .09, smoothWheel: true, anchors: false, prevent: node => !!node.closest('textarea, select, dialog, [data-lenis-prevent]') });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick);
      const title = SplitText.create('.contact-hero-copy h1', { type: 'words', wordsClass: 'contact-title-word', aria: 'auto' });
      const nextTitle = SplitText.create('.contact-next-heading h2', { type: 'words', wordsClass: 'contact-next-word', aria: 'auto' });
      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
      entrance.from('.contact-hero-copy > .contact-eyebrow', { y: 15, opacity: 0, duration: .7, clearProps: 'transform,opacity' })
        .from(title.words, { yPercent: 55, opacity: 0, duration: .85, stagger: .07, clearProps: 'transform,opacity' }, .1)
        .from('.contact-hero-art', { y: 40, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, .2)
        .from('.contact-hero-description, .contact-hero-copy > .contact-pill, .contact-hero-foot', { y: 20, opacity: 0, duration: .75, stagger: .09, clearProps: 'transform,opacity' }, .45);
      gsap.timeline({ scrollTrigger: { id: 'contact-letter', trigger: '.contact-creative-hero', start: 'top top', end: 'bottom top', scrub: .7, invalidateOnRefresh: true } })
        .to('.contact-envelope-drift', { y: mobile ? -18 : -45, rotation: 8, ease: 'none', duration: 1 }, 0)
        .to('.contact-letter', { y: mobile ? -18 : -48, rotation: -2, ease: 'none', duration: 1 }, 0)
        .to('.contact-art-spark', { rotation: 105, ease: 'none', duration: 1 }, 0)
        .to('.contact-hero-copy h1', { y: -18, ease: 'none', duration: 1 }, 0);
      const float = gsap.to('.contact-idea-chip', { id: 'contact-float', y: index => index ? 8 : -8, repeat: -1, yoyo: true, ease: 'sine.inOut', duration: 2.7, stagger: .3, paused: true });
      const floatTrigger = ScrollTrigger.create({ trigger: '.contact-hero-art', start: 'top bottom', end: 'bottom top', onToggle: self => float.paused(pausedRef.current || !self.isActive || document.hidden) });
      loops.current.push({ tween: float, trigger: floatTrigger });
      float.paused(pausedRef.current || !floatTrigger.isActive || document.hidden);
      all('[data-contact-reveal]').forEach(target => gsap.from(target, { y: 28, opacity: .15, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: target, start: 'top 93%', once: true } }));
      gsap.from(nextTitle.words, { opacity: .3, stagger: .1, ease: 'none', scrollTrigger: { id: 'contact-next-title', trigger: '.contact-next-heading', start: 'top 87%', end: 'bottom 55%', scrub: .6 } });
      gsap.from('.contact-next-line > span', { scaleX: 0, ease: 'none', scrollTrigger: { id: 'contact-next-line', trigger: '.contact-next', start: 'top 75%', end: 'bottom 70%', scrub: .7 } });
      gsap.to('.contact-mini-globe', { rotation: 22, ease: 'none', scrollTrigger: { trigger: '.contact-enquiry-section', start: 'top bottom', end: 'bottom top', scrub: .7 } });
      gsap.to('.contact-form-corner', { rotation: 120, ease: 'none', scrollTrigger: { trigger: '.contact-enquiry-card', start: 'top bottom', end: 'bottom top', scrub: .7 } });
      gsap.to('.contact-signoff-star', { rotation: -80, y: -25, ease: 'none', scrollTrigger: { id: 'contact-signoff', trigger: '.contact-signoff', start: 'top bottom', end: 'bottom top', scrub: .8 } });

      const focus = (target: HTMLElement) => {
        // Preserve the normal tab order of inputs reached from validation links.
        if (!target.matches('input, select, textarea, button, a[href], [tabindex]')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      };
      const onAnchor = (event: MouseEvent) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
        if (!link || !element.contains(link) || link.target === '_blank') return;
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!target) return;
        event.preventDefault(); history.pushState(null, '', url.hash);
        lenis.scrollTo(target, { offset: -header() - 18, duration: 1, onComplete: () => focus(target) });
      };
      const onFormFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        if (target.matches('.form-error-summary, .email-fallback')) lenis.scrollTo(target, { offset: -header() - 18, immediate: true });
      };
      document.addEventListener('click', onAnchor); element.addEventListener('focusin', onFormFocus);
      const modal = () => lenis[document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]') ? 'stop' : 'start']();
      const body = new MutationObserver(modal), dialogs = new MutationObserver(modal);
      body.observe(document.body, { attributes: true, attributeFilter: ['style'] });
      dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
      modal();
      let timer: ReturnType<typeof setTimeout>;
      const refresh = () => { if (disposed) return; clearTimeout(timer); timer = setTimeout(() => { if (!disposed) { lenis.resize(); ScrollTrigger.refresh(); } }, 150); };
      const resize = new ResizeObserver(refresh);
      element.querySelectorAll('.contact-form, .contact-questions').forEach(target => resize.observe(target));
      // Native details, errors and fallback panels can change the document height.
      element.addEventListener('toggle', refresh, true);
      window.addEventListener('load', refresh); document.fonts.ready.then(refresh);
      const initialHash = location.hash;
      const hashTimer = setTimeout(() => { if (!disposed && initialHash && location.hash === initialHash) { const target = document.getElementById(decodeURIComponent(initialHash.slice(1))); if (target) lenis.scrollTo(target, { offset: -header() - 18, immediate: true }); } }, 250);
      ScrollTrigger.sort(); ScrollTrigger.refresh(); refresh();
      return () => {
        disposed = true; clearTimeout(timer); clearTimeout(hashTimer);
        document.removeEventListener('click', onAnchor); element.removeEventListener('focusin', onFormFocus); element.removeEventListener('toggle', refresh, true); window.removeEventListener('load', refresh);
        body.disconnect(); dialogs.disconnect(); resize.disconnect(); title.revert(); nextTitle.revert();
        gsap.ticker.remove(tick); lenis.destroy(); loops.current = [];
        document.documentElement.classList.remove('contact-smooth-scroll');
      };
    });
    return () => media.revert();
  }, { scope: root });
  return <AmbientMotionProvider paused={paused} toggle={() => setPaused(value => !value)}><div className="creative-contact" ref={root}>{children}</div></AmbientMotionProvider>;
}
