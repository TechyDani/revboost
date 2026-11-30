'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { AmbientMotionProvider } from '@/components/home-motion';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
type Loop = { animation: gsap.core.Timeline; trigger: ScrollTrigger };

export default function WorkMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const loops = useRef<Loop[]>([]);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
    loops.current.forEach(({ animation, trigger }) => animation.paused(paused || !trigger.isActive));
  }, [paused]);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia(element);
    media.add({ mobile: '(max-width: 767px)', motion: '(prefers-reduced-motion: no-preference)' }, context => {
      if (!context.conditions?.motion) return;
      const mobile = !!context.conditions.mobile;
      const q = (selector: string) => element.querySelector<HTMLElement>(selector)!;
      const all = (selector: string) => Array.from(element.querySelectorAll<HTMLElement>(selector));
      const viewport = q('.work-opening-viewport');
      const cards = all('.work-opening-card');
      const center = (cards.length - 1) / 2;
      const width = () => viewport.clientWidth;
      const height = () => viewport.clientHeight;
      const header = () => document.querySelector<HTMLElement>('.header')?.offsetHeight || (mobile ? 64 : 80);
      const step = () => mobile ? Math.min(45, (width() - 110) / Math.max(1, cards.length - 1)) : Math.min(123, width() * .09);
      let disposed = false;
      loops.current = [];
      element.classList.add('work-has-motion');
      document.documentElement.classList.add('work-smooth-scroll');
      const lenis = new Lenis({ lerp: .09, smoothWheel: true, anchors: false, prevent: node => !!node.closest('dialog, [data-lenis-prevent]') });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      const fan = { x: (index: number) => (index - center) * step(), y: (index: number) => Math.pow(Math.abs(index - center), 1.5) * (mobile ? 9 : 16), rotation: (index: number) => (index - center) * 9, scale: 1 };
      gsap.set(cards, fan);
      gsap.set(viewport, { '--catalog-card-open': 0 });
      gsap.set('.work-concept-copy, .work-product-scene', { autoAlpha: 0, pointerEvents: 'none' });
      gsap.from('.work-opening-copy > *', { y: 25, opacity: 0, duration: .85, stagger: .09, ease: 'power3.out' });
      gsap.from('.work-opening-card-link', { y: 80, opacity: 0, stagger: .055, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity' });
      const opening = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { id: 'work-opening', trigger: '.work-opening', start: () => `top ${header()}`, end: () => `+=${innerHeight * (mobile ? 3.2 : 4)}`, pin: viewport, scrub: .7, anticipatePin: 1, invalidateOnRefresh: true } });
      const orbitX = [-.43, -.28, .03, .26, .45, .32, -.38];
      const orbitY = [-.25, .28, -.54, -.47, .1, .44, -.55];
      opening.addLabel('fan', 0)
        .to('.work-opening-copy', { y: -65, autoAlpha: 0, duration: .5 }, .15)
        .to('.work-opening-meta', { autoAlpha: 0, duration: .3 }, .15)
        .to(cards, { x: index => width() * orbitX[index % orbitX.length], y: index => height() * orbitY[index % orbitY.length], rotation: index => (index % 2 ? 1 : -1) * (18 + index * 2), scale: mobile ? .8 : 1.05, duration: 1.1, stagger: .025 }, .3)
        .to(viewport, { '--catalog-card-open': 1, duration: .8 }, .3)
        .addLabel('orbit', 1.6)
        .to(cards, { ...fan, y: index => height() * .12 + Math.pow(Math.abs(index - center), 1.5) * (mobile ? 9 : 16), scale: mobile ? .92 : 1, duration: 1.15, stagger: .025 }, 1.7)
        .to(viewport, { '--catalog-card-open': 0, duration: .8 }, 1.8)
        .to('.work-concept-copy', { autoAlpha: 1, pointerEvents: 'auto', y: 0, duration: .6 }, 1.9)
        .addLabel('concept', 3.05)
        .to('.work-concept-copy', { autoAlpha: 0, pointerEvents: 'none', y: -40, duration: .5 }, 3.15)
        .to(cards, { y: () => height() * .8, autoAlpha: 0, duration: .65, stagger: .03 }, 3.2)
        .set('.work-product-scene', { autoAlpha: 1, pointerEvents: 'auto' }, 3.4)
        .fromTo('.work-product-scene', { clipPath: 'inset(35% 34% 35% 34% round 28px)', scale: .85 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, duration: 1.25, ease: 'power3.inOut' }, 3.4)
        .fromTo('.work-product-browser', { y: 100, rotation: -12, scale: .7 }, { y: 0, rotation: -5, scale: 1, duration: 1.3 }, 3.5)
        .fromTo('.work-product-catalog', { y: 150, rotation: 25 }, { y: 0, rotation: 10, duration: 1.2 }, 3.7)
        .fromTo('.work-product-caption', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: .6 }, 4.05)
        .addLabel('product', 4.75)
        .to({}, { duration: .4 }, 4.75);

      const glyphLoop = gsap.timeline({ repeat: -1, repeatDelay: 2.8, paused: true });
      glyphLoop.to('.work-title-letter', { rotationX: -90, opacity: 0, duration: .3, stagger: .08, ease: 'power2.in' }, .8)
        .fromTo('.work-title-icon', { rotationX: 90, autoAlpha: 0 }, { rotationX: 0, autoAlpha: 1, duration: .35, stagger: .08 }, .95)
        .to('.work-title-icon', { rotationX: -90, autoAlpha: 0, duration: .3, stagger: .08 }, 2.6)
        .to('.work-title-letter', { rotationX: 0, opacity: 1, duration: .35, stagger: .08 }, 2.75);
      const glyphTrigger = ScrollTrigger.create({ trigger: '.work-opening-copy', start: 'top bottom', end: 'bottom top', onToggle: self => glyphLoop.paused(pausedRef.current || !self.isActive) });
      loops.current.push({ animation: glyphLoop, trigger: glyphTrigger });
      glyphLoop.paused(pausedRef.current || !glyphTrigger.isActive);

      const story = q('.work-story');
      const track = q('.work-story-track');
      const storyTimeline = gsap.timeline({ scrollTrigger: { id: 'work-story', trigger: story, start: () => `top ${header()}`, end: () => `+=${innerHeight * (mobile ? 3.2 : 3.5)}`, pin: '.work-story-viewport', scrub: .8, anticipatePin: 1, invalidateOnRefresh: true } });
      storyTimeline.to(track, { x: () => -Math.max(0, track.scrollWidth - story.clientWidth), ease: 'none', duration: 3 }, 0)
        .to('.work-story-orb', { rotation: 120, scale: 1.1, duration: 3, ease: 'none' }, 0);
      const storyLoop = gsap.timeline({ repeat: -1, yoyo: true, paused: true }).to('.work-story-sticker', { y: index => index % 2 ? 12 : -12, rotation: index => index % 2 ? -7 : 7, duration: 2.6, stagger: .15, ease: 'sine.inOut' });
      const storyTrigger = ScrollTrigger.create({ trigger: story, start: 'top bottom', end: 'bottom top', onToggle: self => storyLoop.paused(pausedRef.current || !self.isActive) });
      loops.current.push({ animation: storyLoop, trigger: storyTrigger });
      storyLoop.paused(pausedRef.current || !storyTrigger.isActive);
      const split = SplitText.create('.work-collection-heading h2', { type: 'words', wordsClass: 'work-heading-word', aria: 'auto' });
      gsap.from(split.words, { yPercent: 85, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.work-collection-heading', start: 'top 90%', toggleActions: 'play none none reverse' } });

      const anchor = (event: MouseEvent) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
        if (!link || !element.contains(link) || link.target === '_blank') return;
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!target) return;
        event.preventDefault(); history.pushState(null, '', url.hash);
        lenis.scrollTo(target, { offset: -header() - 18, duration: 1.35, onComplete: () => { if (!target.hasAttribute('tabindex')) target.tabIndex = -1; target.focus({ preventScroll: true }); } });
      };
      document.addEventListener('click', anchor);
      const modal = () => lenis[document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]') ? 'stop' : 'start']();
      const observer = new MutationObserver(modal);
      observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
      const dialogs = new MutationObserver(modal);
      dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
      let refreshTimer: ReturnType<typeof setTimeout>;
      const refresh = () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => { if (!disposed) { lenis.resize(); ScrollTrigger.refresh(); } }, 180); };
      const resize = new ResizeObserver(refresh);
      resize.observe(q('.work-collection-grid'));
      window.addEventListener('work-layout-change', refresh);
      window.addEventListener('load', refresh);
      document.fonts.ready.then(refresh);
      ScrollTrigger.sort(); ScrollTrigger.refresh(); refresh();
      const initialHash = location.hash;
      const hashTimer = setTimeout(() => { if (!disposed && initialHash && location.hash === initialHash) { const target = document.getElementById(decodeURIComponent(initialHash.slice(1))); if (target) lenis.scrollTo(target, { immediate: true, offset: -header() - 18 }); } }, 250);
      return () => {
        disposed = true; clearTimeout(refreshTimer); clearTimeout(hashTimer);
        document.removeEventListener('click', anchor); observer.disconnect(); dialogs.disconnect(); resize.disconnect();
        window.removeEventListener('work-layout-change', refresh); window.removeEventListener('load', refresh);
        split.revert(); gsap.ticker.remove(tick); lenis.destroy(); loops.current = [];
        element.classList.remove('work-has-motion'); document.documentElement.classList.remove('work-smooth-scroll');
      };
    });
    return () => media.revert();
  }, { scope: root });
  return <AmbientMotionProvider paused={paused} toggle={() => setPaused(value => !value)}><div className="creative-work" ref={root}>{children}</div></AmbientMotionProvider>;
}
