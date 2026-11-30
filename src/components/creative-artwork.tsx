'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import { Play } from 'lucide-react';
import type { CreativeArtwork } from '@/content/creative-artwork';
import { useAmbientMotion } from '@/components/home-motion';

function MotionPreview({ art, decorative }: { art: CreativeArtwork; decorative: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const { paused } = useAmbientMotion();
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function update() {
      if (!element) return;
      if (visible && !element.closest('[inert]') && !paused && !reduce.matches && !document.hidden) element.play().catch(() => { /* Keep the poster if autoplay is unavailable. */ });
      else element.pause();
    }
    const observer = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting || false; update(); }, { threshold: .15 });
    observer.observe(element);
    // Pinned chapters share geometry; intersection alone cannot detect a hidden chapter.
    const scene = element.closest('[data-motion-scene]');
    const sceneObserver = new MutationObserver(update);
    if (scene) sceneObserver.observe(scene, { attributes: true, attributeFilter: ['inert'] });
    reduce.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); sceneObserver.disconnect(); reduce.removeEventListener('change', update); document.removeEventListener('visibilitychange', update); element.pause(); };
  }, [paused, art.videoSrc]);
  return <video ref={video} className="artwork-motion-preview" src={art.videoSrc} poster={art.src} muted playsInline loop preload="none" aria-label={decorative ? undefined : art.label} aria-hidden={decorative || undefined} style={{ objectFit: art.fit || 'contain', backgroundColor: art.accent }} />;
}

export function CatalogArtwork({ art, sizes, priority = false, decorative = false, featured = false }: { art: CreativeArtwork; sizes: string; priority?: boolean; decorative?: boolean; featured?: boolean }) {
  return <div className={`catalog-artwork${featured ? ' catalog-artwork-featured' : ''}`} style={{ backgroundColor: featured ? 'transparent' : art.accent || '#ece4d7' }}>
    <div className="catalog-page catalog-spread"><Image src={art.spreadSrc || art.src} alt={decorative ? '' : art.spreadAlt || art.alt} fill sizes={sizes} /></div>
    <div className="catalog-page catalog-cover"><Image src={art.src} alt={decorative ? '' : art.alt} fill sizes={sizes} priority={priority} /></div>
  </div>;
}

export function ArtworkImage({ art, sizes, priority = false, decorative = false, animate = false }: { art: CreativeArtwork; sizes: string; priority?: boolean; decorative?: boolean; animate?: boolean }) {
  if (art.kind === 'catalog' && animate) return <div className="poster-artwork poster-artwork-catalog"><CatalogArtwork art={art} sizes={sizes} priority={priority} decorative={decorative} /><span className="artwork-type-badge" aria-hidden="true">Catalog design</span></div>;
  if (art.layout !== 'website') return <div className={`poster-artwork poster-artwork-${art.kind}`} style={{ backgroundColor: art.accent || '#f6f4f0' }}>
    <Image src={art.src} alt={decorative ? '' : art.alt} fill sizes={sizes} priority={priority} style={{ objectFit: art.fit || 'cover' }} />
    {animate && art.videoSrc && <MotionPreview art={art} decorative={decorative} />}
    {art.kind === 'animation' && <span className="artwork-type-badge" aria-hidden="true"><Play size={10} fill="currentColor" />Animation</span>}
    {art.kind === 'catalog' && <span className="artwork-type-badge" aria-hidden="true">Catalog design</span>}
  </div>;
  return <div className="website-artwork" style={{ '--website-accent': art.accent || '#dce6df' } as CSSProperties}>
    <span className="website-artwork-category" aria-hidden="true">WEB & DIGITAL</span>
    <div className="website-artwork-window"><div className="website-artwork-toolbar" aria-hidden="true"><i /><i /><i /></div><div className="website-artwork-screen"><Image src={art.src} alt={decorative ? '' : art.alt} fill sizes={sizes} priority={priority} /></div></div>
    <span className="website-artwork-title" aria-hidden="true">{art.label}<span>Website development</span></span>
  </div>;
}
