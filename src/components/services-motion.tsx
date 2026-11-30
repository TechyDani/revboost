'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ServicesMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.services-hero-copy > *', { y: 25, opacity: 0, stagger: .09, duration: .8, ease: 'power3.out' });
      gsap.from('.services-hero-tile', { y: 55, opacity: 0, stagger: .12, duration: .95, ease: 'power3.out', delay: .2 });
      gsap.to('.services-hero-art', { y: index => index % 2 ? -45 : 28, rotation: index => index % 2 ? 5 : -5, ease: 'none', scrollTrigger: { id: 'services-artwork', trigger: '.services-hero-gallery', start: 'top 65%', end: 'bottom top', scrub: .7 } });
      gsap.utils.toArray<HTMLElement>('.service-chapter').forEach(chapter => {
        gsap.from(chapter.querySelectorAll('.services-chapter-art'), { y: 65, rotation: index => index % 2 ? 8 : -8, ease: 'none', scrollTrigger: { trigger: chapter, start: 'top 85%', end: 'bottom 45%', scrub: .8 } });
      });
      gsap.utils.toArray<HTMLElement>('[data-services-reveal]').forEach(target => {
        gsap.from(target, { y: 30, opacity: 0, duration: .75, ease: 'power3.out', scrollTrigger: { trigger: target, start: 'top 92%', toggleActions: 'play none none reverse' } });
      });
    });
    return () => media.revert();
  }, { scope: root });
  return <div className="creative-services" ref={root}>{children}</div>;
}

export function ServicesNav() {
  const [active, setActive] = useState('brand');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('.service-chapter').forEach(chapter => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);
  return <nav className="services-directory-nav" aria-label="Service disciplines">
    <div className="services-shell"><span>Find your starting point</span><div>{['Brand', 'Marketing', 'Technology'].map(group => <a key={group} href={`#${group.toLowerCase()}`} aria-current={active === group.toLowerCase() ? 'location' : undefined}>{group}</a>)}</div><a className="services-nav-contact" href="/contact#project-enquiry">Let’s talk</a></div>
  </nav>;
}
