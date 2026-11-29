'use client';

import Image from 'next/image';
import Link from '@/components/link';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Film, Pause, Play, VolumeX, X } from 'lucide-react';
import { animations, type Animation } from '@/content/animations';
import './animation-showcase.css';

export default function AnimationShowcase() {
  const [paused, setPaused] = useState(false);
  const pauseControl = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Animation | null>(null);
  const [playbackError, setPlaybackError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    // The video is mounted only after an explicit choice. Muted playback is mobile-safe.
    video.current?.play().catch(() => { /* Native controls remain available if playback is blocked. */ });
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [selected]);

  function openFilm(event: MouseEvent<HTMLAnchorElement>, film: Animation, duplicate = false) {
    // Keep ordinary file links available for modified clicks and no-JavaScript use.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    returnFocus.current = duplicate ? pauseControl.current : event.currentTarget;
    setPlaybackError(false);
    setSelected(film);
  }

  function closeFilm() {
    video.current?.pause();
    setSelected(null);
  }

  return (
    <section className="motion-showcase" id="animations" aria-labelledby="motion-heading">
      <div className="container">
        <div className="motion-heading" data-reveal>
          <div>
            <p className="motion-eyebrow"><Film size={16} strokeWidth={1.5} aria-hidden="true" /> The motion collection</p>
            <h2 id="motion-heading">Some ideas<br />need to <em>move.</em></h2>
          </div>
          <div className="motion-intro">
            <p>Brand stories, playful characters and products in motion. A collection of films made to bring the message to life.</p>
            <a href="#motion-films" className="motion-explore">Find your next favourite <span aria-hidden="true">+</span></a>
          </div>
        </div>

        <div className="motion-toolbar">
          <p className="motion-result-count">{animations.length} films · Select a film to watch</p>
          <div className="motion-row-controls">
            <span className="motion-reduced-note">Motion off · Your device preference</span>
            <button className="motion-pause" ref={pauseControl} type="button" onClick={() => { if (paused && viewport.current) viewport.current.scrollLeft = 0; setPaused(!paused); }} aria-pressed={paused} aria-controls="motion-films">
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              {paused ? 'Resume movement' : 'Pause movement'}
            </button>
          </div>
        </div>

        <div className="motion-film-viewport" ref={viewport} id="motion-films" data-paused={paused || !!selected} tabIndex={0} role="region" aria-label="Animation films. Pause the movement, or focus this row to browse manually." onPointerDown={event => { if (event.pointerType === 'touch') setPaused(true); }} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.scrollLeft = 0; }}>
          <div className="motion-film-track" style={{ '--motion-cycle': `${animations.length * 7}s` } as CSSProperties}>
            {[false, true].map(duplicate => (
              <div className="motion-film-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {animations.map(film => (
                  <article className="motion-film" key={film.slug}>
                    <a className="motion-film-cover" href={film.src} tabIndex={duplicate ? -1 : undefined} onClick={event => openFilm(event, film, duplicate)} aria-label={`Play ${film.title}: ${film.subtitle} (${film.duration})`} aria-haspopup="dialog" style={{ '--film-surface': film.surface } as CSSProperties}>
                      <Image src={film.poster} width={film.width} height={film.height} alt={duplicate ? '' : film.posterAlt} loading="lazy" sizes="(max-width: 767px) 220px, 300px" />
                      <span className="motion-film-top"><span>{film.category}</span><span>{film.duration}</span></span>
                      <span className="motion-play"><Play size={24} fill="currentColor" strokeWidth={0} aria-hidden="true" /><span>Play film</span></span>
                    </a>
                    <div className="motion-film-caption"><h3><a href={film.src} tabIndex={duplicate ? -1 : undefined} onClick={event => openFilm(event, film, duplicate)} aria-haspopup="dialog">{film.title}</a></h3><p>{film.subtitle}</p></div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="motion-bottom"><p>Have a story waiting to move?</p><Link href="/contact?service=social-media-marketing#project-enquiry">Let’s make it happen <span aria-hidden="true">+</span></Link></div>
      </div>

      <dialog className="motion-dialog" ref={dialog} aria-labelledby="motion-player-title" aria-describedby="motion-player-description" onCancel={event => { event.preventDefault(); closeFilm(); }} onClick={event => { if (event.target === dialog.current) closeFilm(); }}>
        {selected && <div className="motion-player-shell">
          <div className="motion-dialog-toolbar"><span>Now playing · {selected.title}</span><button className="motion-close" type="button" onClick={closeFilm} aria-label="Close film player"><X size={22} /></button></div>
          <div className="motion-player-layout">
          <div className="motion-player-stage">
            <video key={selected.slug} ref={video} controls playsInline muted preload="metadata" poster={selected.poster} width={selected.width} height={selected.height} onError={() => setPlaybackError(true)} aria-label={`${selected.title} animation film`}>
              <source src={selected.src} type="video/mp4" onError={() => setPlaybackError(true)} />
              Your browser does not support embedded video. <a href={selected.src}>Open the video file</a>.
            </video>
          </div>
          <div className="motion-player-info">
            <p className="motion-player-category">{selected.category} <span>·</span> {selected.duration}</p>
            <h3 id="motion-player-title">{selected.title}</h3>
            <p className="motion-player-subtitle">{selected.subtitle}</p>
            <p id="motion-player-description">{selected.description}</p>
            <p className="motion-sound-note"><VolumeX size={17} aria-hidden="true" /> Starts muted. Use the player controls for sound.</p>
            {playbackError && <p className="motion-playback-error" role="alert">This film couldn’t be loaded. Try opening the video file below.</p>}
            <a className="motion-file-link" href={selected.src} target="_blank" rel="noopener noreferrer">Open video file</a>
            <Link className="button home-button-orange motion-player-cta" href="/contact?service=social-media-marketing#project-enquiry">Create something in motion</Link>
          </div>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
