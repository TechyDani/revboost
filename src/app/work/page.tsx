import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from '@/components/link';
import { Eye, Globe2, Heart, Monitor, MousePointer2, Smartphone, Sparkles, WandSparkles } from 'lucide-react';
import WorkFilter from '@/components/work-filter';
import WorkMotion from '@/components/work-motion';
import { ArtworkImage } from '@/components/creative-artwork';
import { AmbientMotionToggle } from '@/components/home-motion';
import { visibleProjects, portfolioPreview } from '@/content/work';
import { workOpening } from '@/content/work-collection';
import '../website-artwork.css';
import './work.css';

export const metadata: Metadata = {
  title: 'Selected Work',
  description: 'Explore RevBoost websites, social campaigns, catalogue design and animation. Different disciplines, connected by a clear idea.',
  alternates: { canonical: '/work' },
};

export default function Work() {
  const opening = workOpening(visibleProjects);
  const center = (opening.length - 1) / 2;
  const glyphs = [Eye, Smartphone, Heart, Monitor, MousePointer2, Globe2, Sparkles];
  const featured = visibleProjects.find(project => project.slug === 'bannucci-llc')!;
  return <WorkMotion>
    <section className="work-opening" aria-labelledby="work-title">
      <div className="work-opening-viewport">
        <div className="work-opening-copy">
          <p className="work-eyebrow">RevBoost / Selected work</p>
          <h1 id="work-title" aria-label="Stories in motion."><span aria-hidden="true">Stories in </span><span className="work-title-word" aria-hidden="true">{'motion.'.split('').map((letter, index) => { const Icon = glyphs[index]; return <span className="work-title-cell" key={index}><span className="work-title-letter">{letter}</span><span className={`work-title-icon work-token-${index % 3}`}><Icon strokeWidth={1.5} /></span></span>; })}</span></h1>
          <p className="work-opening-description">Websites. Campaigns. Design. Motion.<br />Different ways to make an idea matter.</p>
          <a href="#projects" className="work-button">Browse the collection</a>
        </div>
        <div className="work-opening-art" aria-label="A selection of our creative work">
          {opening.map((art, index) => <div className="work-opening-card" key={art.id} data-artwork-kind={art.kind} style={{ '--work-card-x': `${(index - center) * 123}px`, '--work-card-y': `${Math.abs(index - center) ** 1.5 * 16}px`, '--work-card-angle': `${(index - center) * 9}deg`, '--work-card-order': index + 1 } as CSSProperties}><Link className="work-opening-card-link" href={art.href} aria-label={`Explore ${art.label}`}><ArtworkImage art={art} animate priority={index > 0 && index < 6} sizes="(max-width: 767px) 120px, 240px" /></Link></div>)}
        </div>
        <div className="work-opening-meta work-shell"><span>A few things we’ve put into the world.</span><span>Scroll to see the bigger picture.</span></div>
        <div className="work-opening-controls"><AmbientMotionToggle /></div>
        <div className="work-concept-copy"><p className="work-eyebrow">From a first thought to the final detail</p><h2>Ideas with character.<br /><span>Work with purpose.</span></h2><p>Thought through. Made together.<br />Built for the people on the other side.</p><a href="#projects" className="work-button">Explore all work</a></div>
        <div className="work-product-scene">
          <p className="work-product-topline">Designed to be <span>seen.</span></p>
          <Link className="work-product-browser" href="/work/bannucci-llc" aria-label="Explore the Bannucci website"><div className="work-browser-toolbar" aria-hidden="true"><i /><i /><i /><span>Bannucci LLC</span></div><div className="work-browser-image"><Image src={`/media/${featured.image}`} alt={featured.alt} fill sizes="(max-width: 767px) 90vw, 1000px" /></div></Link>
          <Link className="work-product-catalog" href="/work/bannucci-catalog"><Image src="/media/bannucci-catalog.webp" alt="Bannucci Product Catalog 2026 cover" fill sizes="(max-width: 767px) 30vw, 300px" /></Link>
          <div className="work-product-caption"><p>Built to be <span>used.</span></p><Link href="/work/bannucci-llc" className="work-light-button">Explore Bannucci</Link></div>
        </div>
      </div>
    </section>

    <section className="work-story" aria-labelledby="work-story-heading">
      <div className="work-story-viewport">
        <div className="work-story-track">
          <div className="work-story-panel work-story-first"><div><p className="work-eyebrow">Different disciplines. One creative energy.</p><h2 id="work-story-heading"><span>Designing</span> experiences<br />that move <span>people.</span></h2></div><span className="work-story-sticker work-sticker-pink">Motion as language</span><span className="work-story-sticker work-sticker-yellow">Movement matters</span><span className="work-story-sticker work-sticker-blue">Made with purpose</span><div className="work-story-orb" aria-hidden="true"><Globe2 strokeWidth={.8} /></div><Sparkles className="work-story-star" aria-hidden="true" /></div>
          <div className="work-story-panel"><p>We connect <span className="work-inline-token work-token-purple"><WandSparkles aria-hidden="true" /></span><br /><strong>ideas</strong> with the people<br />they’re made for.</p><span className="work-story-sticker work-sticker-blue">A little perspective</span><Eye className="work-story-eye" strokeWidth={1.2} aria-hidden="true" /></div>
          <div className="work-story-panel"><p>Through <strong>design,</strong><br /><strong>digital</strong> and a little<br /><span className="work-inline-motion">motion.</span><span className="work-inline-token work-token-yellow"><MousePointer2 aria-hidden="true" /></span></p><span className="work-story-sticker work-sticker-pink">Connected creativity</span><Sparkles className="work-story-star" aria-hidden="true" /></div>
          <div className="work-story-panel work-story-last"><p>The <strong>work</strong><span className="work-inline-token work-token-pink"><Heart aria-hidden="true" /></span><br />speaks.</p><a href="#projects" className="work-dark-link">See what we mean</a></div>
        </div>
        <AmbientMotionToggle />
        <span className="work-story-scroll-note" aria-hidden="true">Keep scrolling. There’s more to the story.</span>
      </div>
    </section>

    <section className="work-collection work-shell" id="projects" tabIndex={-1} aria-labelledby="work-collection-title">
      <div className="work-collection-heading"><div><p className="work-eyebrow">The things we make</p><h2 id="work-collection-title">The work<span>.</span></h2></div><p>From the first impression to the final frame.<br />Find something that feels like your next move.</p></div>
      <WorkFilter projects={visibleProjects} />
      {portfolioPreview && <p className="work-credit-note">Original project credits are retained on each collection page.</p>}
    </section>
    <section className="work-closing work-shell"><p className="work-eyebrow">Let’s make what comes next</p><h2>Your next story.<br /><span>Our next collaboration.</span></h2><Link className="work-button" href="/contact#project-enquiry">Bring us your idea</Link><span className="work-closing-mark" aria-hidden="true"><Sparkles strokeWidth={1} /></span></section>
  </WorkMotion>;
}
