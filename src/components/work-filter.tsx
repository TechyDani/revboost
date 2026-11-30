'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X, VolumeX } from 'lucide-react';
import { ArtworkImage } from '@/components/creative-artwork';
import { workCollection, workCategories, type WorkCategory, type WorkCollectionItem } from '@/content/work-collection';
import type { Animation } from '@/content/animations';
import type { Project } from '@/content/work';
import './animation-showcase.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WorkFilter({ projects }: { projects: Project[] }) {
  const collection = useMemo(() => workCollection(projects), [projects]);
  const [category, setCategory] = useState<WorkCategory>('All');
  const grid = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Animation | null>(null);
  const [error, setError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const returnFocus = useRef<HTMLAnchorElement | null>(null);
  useEffect(() => {
    const sync = () => { const value = new URLSearchParams(location.search).get('category'); setCategory(workCategories.includes(value as WorkCategory) ? value as WorkCategory : 'All'); };
    sync(); window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  const filtered = collection.filter(item => category === 'All' || item.categories.includes(category));
  useGSAP(() => {
    const media = gsap.matchMedia(grid);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('.work-collection-card', { opacity: 0, y: 38 });
      ScrollTrigger.batch(grid.current!.querySelectorAll('.work-collection-card'), { start: 'top 96%', once: true, onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: .75, stagger: .06, ease: 'power3.out', overwrite: 'auto' }) });
    });
    window.dispatchEvent(new Event('work-layout-change'));
    return () => media.revert();
  }, { scope: grid, dependencies: [category], revertOnUpdate: true });
  useEffect(() => {
    if (!selected) return;
    const element = dialog.current;
    const player = video.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal(); document.body.style.overflow = 'hidden';
    player?.play().catch(() => { /* Native controls remain usable if autoplay is blocked. */ });
    return () => { player?.pause(); element?.close(); document.body.style.overflow = previousOverflow; returnFocus.current?.focus({ preventScroll: true }); };
  }, [selected]);
  function choose(value: WorkCategory) {
    setCategory(value);
    const url = new URL(location.href);
    if (value === 'All') url.searchParams.delete('category'); else url.searchParams.set('category', value);
    history.pushState(null, '', url);
  }
  function open(event: MouseEvent<HTMLAnchorElement>, item: WorkCollectionItem) {
    if (!item.film || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); returnFocus.current = event.currentTarget; setError(false); setSelected(item.film);
  }
  return <>
    <div className="work-filter-bar"><div role="group" aria-label="Filter work by discipline">{workCategories.map(value => <button key={value} type="button" aria-pressed={category === value} aria-controls="work-collection-grid" onClick={() => choose(value)}>{value}<span>{value === 'All' ? collection.length : collection.filter(item => item.categories.includes(value)).length}</span></button>)}</div><p role="status" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}</p></div>
    <div className="work-collection-grid" id="work-collection-grid" ref={grid} data-filtered={category !== 'All'}>{filtered.map(item => <article className={`work-collection-card work-kind-${item.kind}`} key={item.id} data-work-id={item.id}>
      <a className="work-collection-image" href={item.href} onClick={event => open(event, item)} aria-label={item.film ? `Play ${item.title}: ${item.subtitle}` : `Explore ${item.title}: ${item.subtitle}`} aria-haspopup={item.film ? 'dialog' : undefined} style={{ '--work-surface': item.accent || '#eee9df' } as CSSProperties}>
        {item.kind === 'website' ? <div className="work-collection-browser"><div className="work-browser-toolbar" aria-hidden="true"><i /><i /><i /><span>{item.title}</span></div><div className="work-browser-image"><Image src={item.fullImage || item.src} alt={item.alt} fill sizes="(max-width: 767px) 90vw, 800px" /></div></div> : <ArtworkImage art={item} sizes="(max-width: 767px) 90vw, 600px" />}
        {item.film && <span className="work-card-play"><Play size={19} fill="currentColor" aria-hidden="true" />Play film<span>{item.film.duration}</span></span>}
        <span className="work-card-discipline">{item.film?.category || item.categories[0]}</span>
      </a>
      <div className="work-card-caption"><div><h3><a href={item.href} onClick={event => open(event, item)} aria-haspopup={item.film ? 'dialog' : undefined}>{item.title}</a></h3><p>{item.subtitle}</p></div><span aria-hidden="true">{item.kind === 'animation' ? 'Film' : item.kind === 'website' ? 'Web' : item.kind === 'catalog' ? 'Print' : 'Design'}</span></div>
    </article>)}</div>
    {!filtered.length && <div className="work-empty"><h3>More work is on the way.</h3><button type="button" className="work-button" onClick={() => choose('All')}>Explore all work</button></div>}
    <dialog className="motion-dialog work-film-dialog" ref={dialog} aria-labelledby={selected ? 'work-film-title' : undefined} aria-describedby={selected ? 'work-film-description' : undefined} onCancel={event => { event.preventDefault(); setSelected(null); }} onClick={event => { if (event.target === dialog.current) setSelected(null); }}>
      {selected && <div className="motion-player-shell"><div className="motion-dialog-toolbar"><span>Now playing · {selected.title}</span><button className="motion-close" type="button" onClick={() => setSelected(null)} aria-label="Close film player"><X size={22} /></button></div><div className="motion-player-layout"><div className="motion-player-stage"><video ref={video} key={selected.slug} controls playsInline muted preload="metadata" poster={selected.poster} width={selected.width} height={selected.height} aria-label={`${selected.title} animation film`} onError={() => setError(true)}><source src={selected.src} type="video/mp4" onError={() => setError(true)} />Your browser does not support embedded video. <a href={selected.src}>Open video file</a>.</video></div><div className="motion-player-info"><p className="motion-player-category">{selected.category} · {selected.duration}</p><h3 id="work-film-title">{selected.title}</h3><p className="motion-player-subtitle">{selected.subtitle}</p><p id="work-film-description">{selected.description}</p><p className="motion-sound-note"><VolumeX size={17} aria-hidden="true" />Starts muted. Use the player controls for sound.</p>{error && <p className="motion-playback-error" role="alert">This film couldn’t be loaded. Open the video file below to try again.</p>}<a className="motion-file-link" href={selected.src} target="_blank" rel="noopener noreferrer">Open video file</a><a className="work-button" href="/contact?service=social-media-marketing#project-enquiry">Make something in motion</a></div></div></div>}
    </dialog>
  </>;
}
