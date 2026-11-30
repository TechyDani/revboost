import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from '@/components/link';
import { Sparkles } from 'lucide-react';
import { creativeArtwork, heroArtwork } from '@/content/creative-artwork';
import type { Project } from '@/content/work';
import { ArtworkImage } from '@/components/creative-artwork';
import { AmbientMotionToggle } from '@/components/home-motion';

export function CreativeManifesto({ projects }: { projects: Project[] }) {
  const cards = heroArtwork(projects).slice(0, 5);
  return <section className="home-manifesto home-section" aria-labelledby="manifesto-heading">
    <div className="manifesto-art-stack" aria-hidden="true">{cards.map((card, index) => <div className="manifesto-art-card" key={card.src} style={{ zIndex: index + 1 }}><ArtworkImage art={card} decorative sizes="(max-width: 767px) 100px, 155px" /></div>)}</div>
    <div className="manifesto-copy"><p className="home-eyebrow">Your story, a little more extraordinary.</p><h2 id="manifesto-heading">For the ambitious brands.<br />The <span className="manifesto-mint">big thinkers.</span> The <span className="manifesto-doodle"><Sparkles size={39} strokeWidth={1.4} aria-hidden="true" /></span> doers.<br /><span className="manifesto-muted">We turn your next chapter<br className="home-desktop-break" /> into something</span> worth noticing<span className="manifesto-dot">.</span></h2><Link className="home-outline-pill" href="/about">A little about us</Link></div>
  </section>;
}

export function CreativeRibbon({ projects }: { projects: Project[] }) {
  const artwork = creativeArtwork(projects);
  return <section className="creative-ribbon" aria-labelledby="ribbon-heading">
    {[false, true].map(bottom => <div className={`ribbon-scroll-layer ${bottom ? 'ribbon-bottom' : 'ribbon-top'}`} aria-hidden="true" key={String(bottom)}><div className="ribbon-track">{[false, true].map(duplicate => <div className="ribbon-group" key={String(duplicate)}>{artwork.map((art, index) => <div className="ribbon-card" key={art.src} style={{ '--wave-y': `${Math.sin(index * .9 + (bottom ? 1 : 0)) * 34}px`, '--wave-angle': `${Math.sin(index) * 8}deg` } as CSSProperties}><ArtworkImage art={art} decorative sizes="(max-width: 767px) 72px, 105px" /></div>)}</div>)}</div></div>)}
    <div className="ribbon-copy"><span className="home-round-icon"><Sparkles size={24} strokeWidth={1.4} aria-hidden="true" /></span><p className="home-eyebrow">There’s a little of you in everything we make</p><h2 id="ribbon-heading">Find your kind<br />of <span>creative energy.</span></h2><p>Different perspectives. A shared curiosity.<br />A creative team that feels like an extension of yours.</p><Link className="home-outline-pill" href="/about">Meet RevBoost</Link></div>
    <AmbientMotionToggle />
  </section>;
}

export function CreativeStories({ projects }: { projects: Project[] }) {
  const cards = creativeArtwork(projects).filter(art => art.kind === 'animation');
  return <section className="creative-stories home-section" aria-labelledby="stories-heading">
    <div className="creative-stories-heading"><p className="home-eyebrow">Behind every brand</p><h2 id="stories-heading">Every idea<br />has a story.</h2></div>
    <div className="creative-story-grid">
      <Link className="creative-story-card story-card-stack" href="#animations"><div className="story-card-art">{cards.slice(0, 4).map((art, index) => <div className="story-mini-art" key={art.src} style={{ '--story-rotation': `${(index - 1.5) * 9}deg`, '--story-offset': `${(index - 1.5) * 14}px` } as CSSProperties}><ArtworkImage art={art} sizes="140px" /></div>)}<span className="creative-sticker sticker-blue">@ideasinmotion</span></div><h3>More than a still frame.</h3><p>Brand films, explainers and promos. Stories that move with you.</p><span className="home-simple-link">Play the collection</span></Link>
      <Link className="creative-story-card story-card-digital" href="/services/website-development"><div className="story-card-art"><div className="story-orbit orbit-outer" /><div className="story-orbit orbit-inner" /><span className="story-digital-word">think.<br /><span>make.</span><br />connect.</span></div><h3>Built to go somewhere.</h3><p>Thoughtful websites and digital experiences that turn a visit into a next step.</p><span className="home-simple-link">Explore digital</span></Link>
    </div>
  </section>;
}

export function CreativeMosaic({ projects }: { projects: Project[] }) {
  const artwork = creativeArtwork(projects);
  return <section className="creative-mosaic" aria-labelledby="mosaic-heading">
    <h2 className="sr-only" id="mosaic-heading">A world of creative possibilities</h2>
    <div className="mosaic-grid">{Array.from({ length: 15 }, (_, index) => {
      const art = artwork[index % artwork.length];
      return <Link className={`mosaic-card${index === 7 ? ' mosaic-card-center' : ''}`} href={index === 7 ? '#project-enquiry' : art.href} key={index} aria-label={index === 7 ? 'Start your next creative project with RevBoost' : `Explore ${art.label}`} data-mosaic-column={index % 5}>
        {index === 7 ? <Image src="/media/hero-sculpture.webp" alt="Futuristic teal sculpture with a vivid orange visor" fill sizes="(max-width: 767px) 28vw, 220px" /> : <ArtworkImage art={art} sizes="(max-width: 767px) 28vw, 220px" />}
        {index === 7 && <><span className="creative-sticker sticker-mint">@madebyrevboost</span><span className="mosaic-center-caption">Your next chapter.<br /><strong>Let’s make it stand out.</strong></span></>}
      </Link>;
    })}</div>
  </section>;
}
