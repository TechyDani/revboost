'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const AmbientMotionContext = createContext({ paused: false, toggle: () => {} });
type AmbientLoop = { tween: gsap.core.Tween; trigger: ScrollTrigger };

export function useAmbientMotion() { return useContext(AmbientMotionContext); }

export function AmbientMotionProvider({ children, paused, toggle }: { children: ReactNode; paused: boolean; toggle: () => void }) {
  return <AmbientMotionContext.Provider value={{ paused, toggle }}>{children}</AmbientMotionContext.Provider>;
}

export function AmbientMotionToggle() {
  const { paused, toggle } = useContext(AmbientMotionContext);
  return <button type="button" className="ambient-motion-toggle" onClick={toggle} aria-pressed={paused} aria-label={paused ? 'Resume decorative motion' : 'Pause decorative motion'}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{paused ? 'Resume motion' : 'Pause motion'}</button>;
}

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const loops = useRef<AmbientLoop[]>([]);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    loops.current.forEach(({ tween, trigger }) => tween.paused(paused || !trigger.isActive));
  }, [paused]);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia(element);
    media.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)', animate: '(prefers-reduced-motion: no-preference)', room: '(min-height: 600px)' }, context => {
      if (!context.conditions?.animate || !context.conditions?.room) return;
      const mobile = !!context.conditions.mobile;
      const q = <T extends HTMLElement,>(selector: string) => element.querySelector<T>(selector);
      const all = <T extends HTMLElement,>(selector: string) => Array.from(element.querySelectorAll<T>(selector));
      const headerHeight = () => document.querySelector<HTMLElement>('.header-home')?.offsetHeight || (mobile ? 76 : 90);
      let disposed = false;
      const splits: SplitText[] = [];
      const openingStyles = all<HTMLElement>('.gallery-hero-heading, .gallery-hero-bottom, .gallery-hero-footnote, .gallery-card, .gallery-card-link, .fan-sticker-left, .fan-sticker-right, .hero-transition-copy, .hero-feature-panel').map(node => ({ node, style: node.getAttribute('style') }));
      const split = (target: HTMLElement | null) => {
        if (!target) return [];
        const instance = SplitText.create(target, { type: 'words', wordsClass: 'motion-word', aria: 'auto' });
        splits.push(instance);
        return instance.words;
      };
      element.classList.add('has-scroll-motion');
      document.documentElement.classList.add('home-smooth-scroll');
      loops.current = [];

      const lenis = new Lenis({ lerp: .085, smoothWheel: true, anchors: false, prevent: node => !!node.closest('dialog, .motion-film-viewport, [data-lenis-prevent]') });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Match the opening reference: fan → gathered card → diagonal cascade → expanded work.
      const scene = q('.hero-scroll-scene');
      const viewport = q('.hero-scroll-viewport');
      let heroJourney: gsap.core.Timeline | undefined;
      if (scene && viewport) {
        const width = () => viewport.clientWidth;
        const height = () => viewport.clientHeight;
        const cards = all('.gallery-card');
        const center = (cards.length - 1) / 2;
        const step = () => Math.min(cards[0].clientWidth * .65, mobile ? Math.min(70, Math.max(26, (width() - 120) / Math.max(1, cards.length - 1))) : Math.min(118, width() * .086));
        // CSS sizes the cards to the artwork row. Scale their vertical spread too,
        // so the outer cards cannot spill into the description on shorter screens.
        const fanY = (index: number) => Math.pow(Math.abs(index - center), 1.6) * (mobile ? 5 : 7) * Math.min(1, cards[0].clientHeight / (mobile ? 154 : 256));
        const fanTop = () => (q('.gallery-fan')?.offsetTop || 0) + cards[0].offsetTop;
        gsap.set(cards, { x: index => (index - center) * step(), y: fanY, rotation: index => (index - center) * 6, scale: 1, transformOrigin: '50% 65%' });
        // Inherited progress keeps both catalogue renderers tied to this timeline,
        // including a featured catalogue mounted after a carousel selection.
        gsap.set(viewport, { '--catalog-card-open': 0, '--catalog-feature-open': 0 });
        gsap.set('.hero-transition-copy', { autoAlpha: 0, y: 35 });
        gsap.set('.hero-feature-panel', { autoAlpha: 0, pointerEvents: 'none' });
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.from('.gallery-hero-heading', { y: 25, opacity: 0, duration: .85 })
          .from('.gallery-card-link', { scale: .85, opacity: 0, stagger: .065, duration: .9 }, .15)
          .from('.gallery-hero-bottom', { y: 20, opacity: 0, duration: .7 }, .55);

        heroJourney = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: { id: 'home-hero-journey', trigger: scene, start: () => `top ${headerHeight()}`, end: () => `+=${innerHeight * (mobile ? 2.8 : 3.8)}`, pin: viewport, scrub: .65, anticipatePin: 1, invalidateOnRefresh: true },
        });
        heroJourney.addLabel('fan', 0)
          .to('.gallery-hero-heading', { y: -70, autoAlpha: 0, duration: .55 }, .12)
          .to('.gallery-hero-bottom', { y: 35, autoAlpha: 0, duration: .4 }, .12)
          .to('.gallery-hero-footnote, .fan-sticker-left, .fan-sticker-right', { autoAlpha: 0, duration: .3 }, .2)
          .fromTo(cards, { x: index => (index - center) * step(), y: fanY, rotation: index => (index - center) * 6, scale: 1 }, { x: 0, y: () => -height() * .08, rotation: index => (index - center) * 1.5, scale: mobile ? .72 : .65, duration: .95, stagger: .025 }, .3)
          .to(viewport, { '--catalog-card-open': 1, duration: .85 }, .3)
          .addLabel('stack', 1.45)
          .to(cards, { x: index => mobile ? (index - center) * 22 : width() * .27 + (index - center) * width() * .035, y: index => mobile ? height() * .66 - fanTop() + (index - center) * 13 : height() * .035 + (index - center) * 33, autoAlpha: () => mobile && innerHeight < 800 ? 0 : 1, rotation: 0, scale: mobile ? .92 : .9, duration: 1.1, stagger: .025, ease: 'power3.inOut' }, 1.5)
          .to(viewport, { '--catalog-card-open': 0, duration: .75 }, 1.9)
          .to('.hero-transition-copy', { y: 0, autoAlpha: 1, duration: .65 }, 1.65)
          .addLabel('cascade', 2.8)
          .to(cards, { x: index => width() * .85 + index * 55, y: index => -height() * .85 + index * 27, rotation: index => 10 + index * 4, autoAlpha: 0, duration: .8, stagger: .045 }, 3)
          .to('.hero-transition-copy', { y: -35, autoAlpha: 0, duration: .4 }, 3.08)
          .set('.hero-feature-panel', { autoAlpha: 1, pointerEvents: 'auto' }, 3.4)
          .fromTo('.hero-feature-panel .home-section-heading', { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: .6 }, 3.5)
          .fromTo('.hero-feature-panel .featured-stage', { clipPath: 'inset(40% 41% 40% 41% round 22px)', scale: .88, y: 30 }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', scale: 1, y: 0, duration: 1.1, ease: 'power3.inOut' }, 3.48)
          .fromTo('.hero-feature-panel .featured-caption', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, 4.15)
          .to(viewport, { '--catalog-feature-open': 1, duration: 1.1 }, 4.05)
          .addLabel('feature', 4.7)
          .to('.hero-feature-panel .featured-stage', { scale: 1.015, duration: .55, ease: 'none' }, 4.65)
          .to({}, { duration: .2 }, 5.15);
      }

      const logos = all('.home-client-logos > div');
      gsap.from(logos, { y: 28, autoAlpha: 0, stagger: .07, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: '.home-client-strip', start: 'top 88%', toggleActions: 'play none none reverse' } });

      // The same central stack spins, opens diagonally, then clears the manifesto.
      const manifesto = q('.home-manifesto');
      if (manifesto) {
        const art = all('.manifesto-art-card');
        const words = split(q('#manifesto-heading'));
        gsap.set(art, { x: index => (index - 2) * 5, y: index => index * 3, rotation: index => (index - 2) * 6 });
        const story = gsap.timeline({ scrollTrigger: { id: 'home-manifesto', trigger: manifesto, start: () => `top ${headerHeight()}`, end: () => `+=${innerHeight * (mobile ? 1.35 : 1.7)}`, pin: true, scrub: .65, anticipatePin: 1, invalidateOnRefresh: true } });
        story.fromTo(words, { opacity: .16, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0px)', stagger: .04, duration: .5 }, .15)
          .to(art, { rotation: index => 345 + index * 7, y: index => (mobile ? 25 : 40) + index * 4, duration: .75, stagger: .03, ease: 'power2.inOut' }, 0)
          .to(art, { x: index => (index - 2) * manifesto.clientWidth * (mobile ? .19 : .2), y: index => (index - 2) * (mobile ? 30 : 48), rotation: 0, scale: .9, duration: 1, stagger: .04, ease: 'power3.inOut' }, .85)
          .to(art, { x: index => (index - 2) * manifesto.clientWidth * .38, y: index => -innerHeight * .32 + Math.abs(index - 2) * 35, rotation: index => (index - 2) * 12, autoAlpha: 0, duration: .7, stagger: .035 }, 1.95)
          .fromTo('.manifesto-copy .home-outline-pill', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, 2.15)
          .to({}, { duration: .35 }, 2.6);
      }

      const servicesSection = q('.home-services');
      if (servicesSection) {
        const folderCards = all('.folder-artwork-card');
        const canPin = !mobile && servicesSection.offsetHeight < innerHeight - headerHeight() - 25;
        const folderTimeline = gsap.timeline({ scrollTrigger: { id: 'home-service-folder', trigger: servicesSection, start: canPin ? () => `center center+=${headerHeight() / 2}` : 'top 75%', end: canPin ? () => `+=${innerHeight * .9}` : 'bottom 40%', pin: canPin, scrub: .6, invalidateOnRefresh: true } });
        folderTimeline.fromTo('.service-folder', { y: 75, rotation: 4, autoAlpha: .4 }, { y: 0, rotation: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, 0)
          .fromTo(folderCards, { x: index => mobile ? (index % 3 - 1) * 40 : -servicesSection.clientWidth * .35 + (index % 3) * 60, y: index => 220 - index * 38, rotation: index => (index - 2.5) * 9, scale: .6, opacity: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1.1, stagger: .12, ease: 'power3.out' }, .1)
          .fromTo('.home-icon-pile > svg', { y: -90, opacity: 0, rotation: -30 }, { y: 0, opacity: 1, rotation: 0, duration: 1, stagger: .1, ease: 'bounce.out' }, .2);
      }

      function ambient(target: HTMLElement, duration: number, reverse = false) {
        const tween = gsap.fromTo(target, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1, paused: true });
        const trigger = ScrollTrigger.create({ trigger: target.closest('section') || target, start: 'top bottom', end: 'bottom top', onToggle: self => tween.paused(!self.isActive || pausedRef.current) });
        loops.current.push({ tween, trigger });
      }

      const ribbon = q('.creative-ribbon');
      if (ribbon) {
        all('.ribbon-track').forEach((track, index) => ambient(track, mobile ? 35 : 45, index === 1));
        const ribbonWords = split(q('#ribbon-heading'));
        const ribbonTimeline = gsap.timeline({ scrollTrigger: { id: 'home-ribbon', trigger: ribbon, start: () => `top ${headerHeight()}`, end: () => `+=${innerHeight * .85}`, pin: true, scrub: .65, invalidateOnRefresh: true } });
        ribbonTimeline.fromTo('.ribbon-top', { xPercent: -8, rotation: -3 }, { xPercent: 8, rotation: 2, duration: 2, ease: 'none' }, 0)
          .fromTo('.ribbon-bottom', { xPercent: 8, rotation: 3 }, { xPercent: -8, rotation: -2, duration: 2, ease: 'none' }, 0)
          .fromTo(ribbonWords, { y: 28, opacity: .1, filter: 'blur(5px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', stagger: .08, duration: .65, ease: 'power2.out' }, .1);
      }

      const storyCards = all('.creative-story-card');
      storyCards.forEach((card, index) => {
        gsap.fromTo(card, { y: index % 2 ? 165 : 80, rotation: index % 2 ? 4 : -4, opacity: .25 }, { y: 0, rotation: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.creative-story-grid', start: 'top 85%', end: 'bottom 80%', scrub: .6 } });
      });
      gsap.fromTo('.story-mini-art', { rotation: index => index * 45 - 90, x: index => (index - 1.5) * 40, scale: .7 }, { rotation: 0, x: 0, scale: 1, stagger: .06, scrollTrigger: { trigger: '.creative-story-grid', start: 'top 80%', end: 'center center', scrub: .6 } });
      const orbit = q('.story-orbit.orbit-outer');
      if (orbit) gsap.to(orbit, { rotation: 180, ease: 'none', scrollTrigger: { trigger: '.creative-story-grid', start: 'top bottom', end: 'bottom top', scrub: true } });

      const mosaic = q('.creative-mosaic');
      if (mosaic) {
        const cards = all('.mosaic-card:not(.mosaic-card-center)');
        const mosaicTimeline = gsap.timeline({ scrollTrigger: { id: 'home-mosaic', trigger: mosaic, start: () => `top ${headerHeight()}`, end: () => `+=${innerHeight * (mobile ? 1 : 1.4)}`, pin: true, scrub: .65, anticipatePin: 1, invalidateOnRefresh: true } });
        mosaicTimeline.fromTo(cards, { y: index => (index % 2 ? 1 : -1) * innerHeight * .72, x: index => (Number(cards[index].dataset.mosaicColumn) - 2) * (mobile ? 35 : 65), rotation: index => (index % 2 ? 1 : -1) * 16, opacity: 0, scale: .65 }, { y: 0, x: 0, rotation: 0, opacity: 1, scale: 1, stagger: { each: .045, from: 'center' }, duration: 1.5, ease: 'power3.out' }, 0)
          .fromTo('.mosaic-card-center', { scale: .65, rotation: -10, y: 80 }, { scale: mobile ? 1.7 : 1.85, rotation: 0, y: 0, duration: 1.5, ease: 'power3.inOut' }, .15)
          .fromTo('.mosaic-center-caption, .mosaic-card-center .creative-sticker', { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: .45, stagger: .1 }, 1.4)
          .to('.mosaic-grid', { y: -25, duration: .7, ease: 'none' }, 1.85);
      }

      all('.home-process h2, .home-faq h2, .home-contact h2, .creative-stories-heading h2, .home-services-intro h2').forEach(heading => {
        const words = split(heading);
        gsap.fromTo(words, { opacity: .14, y: 16, filter: 'blur(3px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', stagger: .07, ease: 'none', scrollTrigger: { trigger: heading, start: 'top 88%', end: 'bottom 58%', scrub: .45 } });
      });
      gsap.from('.home-process-grid article', { y: 85, rotation: index => (index - 1.5) * 4, opacity: 0, stagger: .15, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.home-process-grid', start: 'top 85%', toggleActions: 'play none none reverse' } });

      const banner = q('.home-creative-banner');
      if (banner) {
        const marquee = q('.home-banner-marquee-track');
        if (marquee) ambient(marquee, 23);
        const bannerTimeline = gsap.timeline({ scrollTrigger: { id: 'home-banner', trigger: banner, start: 'top 68%', end: 'bottom 65%', scrub: .5 } });
        bannerTimeline.from('.home-banner-icons > span', { y: -240, x: index => (index - 2.5) * 35, rotation: index => index * 50 - 120, autoAlpha: 0, duration: 1.4, stagger: .13, ease: 'bounce.out' }, 0)
          .from('.banner-sticker', { scale: .2, rotation: -20, autoAlpha: 0, duration: .8, ease: 'back.out(1.7)' }, .65);
        gsap.to('.home-banner-word', { x: -50, rotation: 5, ease: 'none', scrollTrigger: { trigger: banner, start: 'top bottom', end: 'bottom top', scrub: true } });
      }

      const onAnchor = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
        if (!anchor || anchor.target || anchor.hasAttribute('download')) return;
        const url = new URL(anchor.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!target) return;
        event.preventDefault();
        history.pushState(null, '', url.hash);
        const focusTarget = () => {
          // Preserve the native anchor's keyboard focus destination.
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        };
        if (url.hash === '#selected-work' && heroJourney?.scrollTrigger) lenis.scrollTo(heroJourney.scrollTrigger.labelToScroll('feature'), { duration: 1.6, onComplete: focusTarget });
        else lenis.scrollTo(target, { offset: -headerHeight() - 20, duration: 1.3, onComplete: focusTarget });
      };
      document.addEventListener('click', onAnchor);
      const syncModal = () => {
        if (document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]')) lenis.stop();
        else lenis.start();
      };
      const dialogs = new MutationObserver(syncModal);
      dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
      const bodyStyle = new MutationObserver(syncModal);
      bodyStyle.observe(document.body, { attributes: true, attributeFilter: ['style'] });
      let refreshTimer: ReturnType<typeof setTimeout>;
      const refresh = () => {
        if (disposed) return;
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => { if (!disposed) { lenis.resize(); ScrollTrigger.refresh(); } }, 160);
      };
      const folder = q('.service-folder');
      const resize = new ResizeObserver(refresh);
      if (folder) resize.observe(folder);
      const openingFan = q('.gallery-fan');
      if (openingFan) resize.observe(openingFan);
      document.fonts.ready.then(refresh);
      window.addEventListener('load', refresh);
      // Pins are created in document order; refresh after all their spacers exist.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      refresh();
      const initialHash = location.hash;
      const hashTimer = setTimeout(() => {
        if (!initialHash || location.hash !== initialHash) return;
        if (initialHash === '#selected-work' && heroJourney?.scrollTrigger) lenis.scrollTo(heroJourney.scrollTrigger.labelToScroll('feature'), { immediate: true });
        else {
          const target = document.getElementById(decodeURIComponent(initialHash.slice(1)));
          if (target) lenis.scrollTo(target, { offset: -headerHeight() - 20, immediate: true });
        }
      }, 220);

      return () => {
        disposed = true;
        clearTimeout(refreshTimer);
        clearTimeout(hashTimer);
        resize.disconnect();
        dialogs.disconnect();
        bodyStyle.disconnect();
        document.removeEventListener('click', onAnchor);
        window.removeEventListener('load', refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
        splits.forEach(instance => instance.revert());
        loops.current = [];
        element.classList.remove('has-scroll-motion');
        document.documentElement.classList.remove('home-smooth-scroll');
        // Intro and scrub timelines share these elements. Restore the original
        // attributes explicitly so a short-screen/reduced-motion fallback is readable.
        openingStyles.forEach(({ node, style }) => { if (style === null) node.removeAttribute('style'); else node.setAttribute('style', style); });
      };
    });
    return () => media.revert();
  }, { scope: root });

  return <AmbientMotionContext.Provider value={{ paused, toggle: () => setPaused(value => !value) }}><div className="home-page creative-home" ref={root}>{children}</div></AmbientMotionContext.Provider>;
}
