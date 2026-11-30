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

export default function AboutMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const loops = useRef<AmbientLoop[]>([]);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
    const update = () => loops.current.forEach(({ tween, trigger }) => tween.paused(pausedRef.current || !trigger.isActive || document.hidden));
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [paused]);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia(element);
    media.add({ motion: '(prefers-reduced-motion: no-preference)', pinned: '(min-width: 900px) and (min-height: 820px)', mobile: '(max-width: 767px)' }, context => {
      if (!context.conditions?.motion) return;
      const mobile = !!context.conditions.mobile;
      const q = (selector: string) => element.querySelector<HTMLElement>(selector)!;
      const all = (selector: string) => Array.from(element.querySelectorAll<HTMLElement>(selector));
      const header = () => document.querySelector<HTMLElement>('.header')?.offsetHeight || (mobile ? 64 : 80);
      let disposed = false;
      loops.current = [];
      document.documentElement.classList.add('about-smooth-scroll');
      const lenis = new Lenis({ lerp: .09, smoothWheel: true, anchors: false, prevent: node => !!node.closest('dialog, [data-lenis-prevent]') });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);

      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
      entrance.from('.about-founder-name', { y: 55, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' })
        .from('.about-portrait-card', { y: 65, rotation: 7, opacity: 0, duration: 1.15, clearProps: 'transform,opacity' }, .15)
        .from('.about-floating-label', { y: 25, scale: .8, opacity: 0, duration: .75, stagger: .12, clearProps: 'transform,opacity' }, .65)
        .from('.about-founder-note > *, .about-intro-foot', { y: 22, opacity: 0, duration: .7, stagger: .08, clearProps: 'transform,opacity' }, .8);
      const portrait = gsap.timeline({ scrollTrigger: { id: 'about-portrait', trigger: '.about-founder-intro', start: 'top top', end: 'bottom top', scrub: .7, invalidateOnRefresh: true } });
      portrait.to('.about-founder-name > span', { x: index => (index ? 1 : -1) * (mobile ? 16 : 55), y: -28, ease: 'none', duration: 1 }, 0)
        .to('.about-portrait-parallax', { y: mobile ? -24 : -65, rotation: 4, ease: 'none', duration: 1 }, 0)
        .to('.about-portrait-star', { rotation: 85, ease: 'none', duration: 1 }, 0);
      const float = gsap.to('.about-role-anchor', { y: index => index % 2 ? 8 : -8, duration: 2.6, stagger: .2, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true });
      const floatTrigger = ScrollTrigger.create({ trigger: '.about-portrait-cluster', start: 'top bottom', end: 'bottom top', onToggle: self => float.paused(pausedRef.current || !self.isActive || document.hidden) });
      loops.current.push({ tween: float, trigger: floatTrigger });
      float.paused(pausedRef.current || !floatTrigger.isActive || document.hidden);

      const split = SplitText.create('.about-scroll-statement', { type: 'words', wordsClass: 'about-statement-word', aria: 'auto' });
      gsap.from(split.words, { opacity: .22, stagger: .13, ease: 'none', scrollTrigger: { id: 'about-statement', trigger: '.about-scroll-statement', start: 'top 85%', end: 'bottom 48%', scrub: .6 } });
      all('[data-about-reveal]').forEach(target => gsap.from(target, { y: 30, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: target, start: 'top 94%', toggleActions: 'play none none reverse' } }));
      gsap.from('.about-experience-line > span', { scaleY: 0, ease: 'none', scrollTrigger: { id: 'about-experience', trigger: '.about-experience-list', start: 'top 70%', end: 'bottom 65%', scrub: .6 } });
      gsap.to('.about-closing-star', { rotation: 65, ease: 'none', scrollTrigger: { trigger: '.about-closing', start: 'top bottom', end: 'bottom top', scrub: .8 } });

      const practice = q('.about-practice');
      const scenes = all('.about-discipline-scene');
      const buttons = all('.about-practice-progress button');
      let chapters: gsap.core.Timeline | undefined;
      let current = -1;
      const activate = (index: number) => {
        if (current === index) return;
        current = index;
        scenes.forEach((scene, i) => { scene.inert = i !== index; });
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      };
      const selectChapter = (event: MouseEvent) => {
        const button = (event.target as Element).closest<HTMLButtonElement>('.about-practice-progress button');
        if (!button || !chapters?.scrollTrigger) return;
        const index = Number(button.dataset.chapter);
        const label = chapters.labels[`chapter-${index}`];
        const scroll = chapters.scrollTrigger;
        const destination = scroll.start + (label / chapters.duration()) * (scroll.end - scroll.start);
        // Keyboard users get the same chapter immediately, while the viewport travels.
        chapters.pause().seek(label); activate(index);
        lenis.scrollTo(destination, { duration: .85 });
      };
      if (context.conditions?.pinned) {
        practice.classList.add('about-practice-pinned');
        gsap.set(scenes.slice(1), { autoAlpha: 0, y: 45, pointerEvents: 'none' });
        activate(0);
        chapters = gsap.timeline({ scrollTrigger: { id: 'about-disciplines', trigger: practice, start: () => `top ${header()}`, end: () => `+=${innerHeight * 2.7}`, pin: '.about-practice-viewport', scrub: .7, anticipatePin: 1, invalidateOnRefresh: true }, onUpdate: () => { if (chapters) activate(chapters.time() >= 2.15 ? 2 : chapters.time() >= 1.15 ? 1 : 0); } });
        chapters.addLabel('chapter-0', .2).to({}, { duration: 1 }, 0);
        scenes.slice(1).forEach((scene, i) => {
          const position = i + 1;
          chapters!.to(scenes[i], { autoAlpha: 0, y: -40, pointerEvents: 'none', duration: .35 }, position)
            .to(scene, { autoAlpha: 1, y: 0, pointerEvents: 'auto', duration: .5 }, position + .1)
            .from(scene.querySelectorAll('.about-art-card'), { rotation: index => index ? 22 : -22, scale: .85, duration: .7, ease: 'power2.out' }, position + .1)
            .addLabel(`chapter-${i + 1}`, position + .8);
        });
        chapters.to({}, { duration: .5 }, 2.8);
        chapters.fromTo('.about-practice-progress-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: chapters.duration() }, 0);
        element.addEventListener('click', selectChapter);
        // Tabbing into the section begins at Design, rather than skipping hidden chapters.
        const trigger = chapters.scrollTrigger!;
        if (trigger.progress === 0) activate(0);
      } else {
        scenes.forEach(scene => {
          gsap.from(scene.querySelectorAll('.about-art-card'), { y: 45, rotation: index => index ? 18 : -18, ease: 'none', scrollTrigger: { trigger: scene, start: 'top 85%', end: 'bottom 45%', scrub: .7 } });
        });
      }

      const onAnchor = (event: MouseEvent) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
        if (!link || !element.contains(link) || link.target === '_blank') return;
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!target) return;
        event.preventDefault(); history.pushState(null, '', url.hash);
        lenis.scrollTo(target, { offset: -header() - 18, duration: 1.1, onComplete: () => { if (!target.hasAttribute('tabindex')) target.tabIndex = -1; target.focus({ preventScroll: true }); } });
      };
      document.addEventListener('click', onAnchor);
      const modal = () => lenis[document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]') ? 'stop' : 'start']();
      const body = new MutationObserver(modal), dialogs = new MutationObserver(modal);
      body.observe(document.body, { attributes: true, attributeFilter: ['style'] });
      dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
      let timer: ReturnType<typeof setTimeout>;
      const refresh = () => { if (disposed) return; clearTimeout(timer); timer = setTimeout(() => { if (!disposed) { lenis.resize(); ScrollTrigger.refresh(); } }, 150); };
      document.fonts.ready.then(refresh);
      window.addEventListener('load', refresh);
      const initialHash = location.hash;
      const hashTimer = setTimeout(() => { if (!disposed && initialHash && location.hash === initialHash) { const target = document.getElementById(decodeURIComponent(initialHash.slice(1))); if (target) lenis.scrollTo(target, { offset: -header() - 18, immediate: true }); } }, 250);
      ScrollTrigger.sort(); ScrollTrigger.refresh(); refresh();
      return () => {
        disposed = true; clearTimeout(timer); clearTimeout(hashTimer);
        document.removeEventListener('click', onAnchor); element.removeEventListener('click', selectChapter); window.removeEventListener('load', refresh);
        body.disconnect(); dialogs.disconnect(); split.revert();
        gsap.ticker.remove(tick); lenis.destroy(); loops.current = [];
        practice.classList.remove('about-practice-pinned');
        scenes.forEach(scene => { scene.inert = false; scene.removeAttribute('inert'); });
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === 0)));
        document.documentElement.classList.remove('about-smooth-scroll');
      };
    });
    return () => media.revert();
  }, { scope: root });
  return <AmbientMotionProvider paused={paused} toggle={() => setPaused(value => !value)}><div className="creative-about" ref={root}>{children}</div></AmbientMotionProvider>;
}
