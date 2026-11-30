'use client';

import Image from 'next/image';
import Link from '@/components/link';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight, Globe2, Layers3, Megaphone, PenTool, Sparkles } from 'lucide-react';
import { ServiceIcon } from '@/components/shared';
import { groupDescriptions, services, type Service } from '@/content/services';
import type { Project } from '@/content/work';
import { AmbientMotionToggle } from '@/components/home-motion';
import { ArtworkImage, CatalogArtwork } from '@/components/creative-artwork';
import { creativeArtwork, heroArtwork } from '@/content/creative-artwork';

export function CreativeHero({ projects }: { projects: Project[] }) {
  const cards = heroArtwork(projects);
  const center = (cards.length - 1) / 2;

  return (
    <div className="hero-scroll-scene">
      <div className="hero-scroll-viewport">
      <section className="gallery-hero" aria-labelledby="home-title">
      <div className="gallery-hero-heading">
        <p className="home-eyebrow">Independent minds. Connected creativity.</p>
        <h1 id="home-title">Good ideas deserve<br />to <span>stand out.</span></h1>
      </div>
      <div className="gallery-fan" aria-label="Explore our creative work">
        <span className="creative-sticker sticker-blue fan-sticker-left" aria-hidden="true">@brandthinking</span>
        <span className="creative-sticker sticker-mint fan-sticker-right" aria-hidden="true">@madebyrevboost</span>
        <div className="gallery-fan-cards" style={{ '--card-center': center } as CSSProperties}>
          {cards.map((card, i) => (
            <div className={`gallery-card gallery-card-${i}`} key={card.id} data-artwork-kind={card.kind} style={{ '--card-index': i, '--card-x': `${(i - center) * 118}px`, '--card-y': `${Math.abs(i - center) ** 1.6 * 7}px`, '--card-angle': `${(i - center) * 6}deg`, '--card-order': cards.length - Math.ceil(Math.abs(i - center)) } as CSSProperties}>
              <Link href={card.href} className="gallery-card-link" aria-label={`Explore ${card.label}`}>
                <ArtworkImage art={card} animate priority={i >= 1 && i <= 5} sizes="(max-width: 767px) 130px, 210px" />
                <span className="gallery-card-caption">{card.label}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="gallery-hero-bottom">
        <p>We bring strategy, design and technology together<br className="home-desktop-break" /> to make your brand impossible to scroll past.</p>
        <div className="home-actions"><a className="home-pill" href="#project-enquiry">Let’s make something</a><a className="home-simple-link" href="#selected-work">Explore our work</a></div>
      </div>
      <AmbientMotionToggle />
      <div className="gallery-hero-footnote"><span>Islamabad, Pakistan · Working worldwide</span><a href="#selected-work">Scroll to unfold our story</a></div>
      <div className="hero-transition-copy"><p className="home-eyebrow">Connected creativity</p><h2>Big thinking.<br /><span>Bold making.</span><br />All connected.</h2><p>Strategy, identity, campaigns and digital experiences. A world of possibilities, brought together around your brand.</p><a className="home-pill" href="#expertise">Meet your creative team</a></div>
      </section>
      <div className="hero-feature-panel"><FeaturedWork projects={projects} /></div>
      </div>
    </div>
  );
}

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const opening = [projects[0], projects.find(project => project.theme === 'social'), projects.find(project => project.theme === 'catalog')].filter((project): project is Project => !!project);
  const featuredProjects = [...new Map([...opening, ...projects].map(project => [project.slug, project])).values()];
  const project = featuredProjects[index];
  if (!project) return <section className="home-featured home-section" id="selected-work" aria-labelledby="work-heading"><div className="home-section-heading"><div><p className="home-eyebrow">Ideas made visible</p><h2 id="work-heading">A little creativity.<br />A lot of possibility.</h2></div></div><div className="featured-stage"><a className="featured-art" href="#animations"><Image className="featured-poster" src="/media/animations/revboost-poster.webp" width={720} height={1280} alt="RevBoost brand film" sizes="(max-width: 767px) 80vw, 60vw" /><span className="featured-project-label">Our motion collection</span></a><a className="featured-view-link" href="#animations">Explore our films</a></div><div className="featured-caption"><div><h3>RevBoost, in motion.</h3><p>Creative ideas. Made to move.</p></div></div></section>;
  const changeProject = (direction: number) => setIndex(current => (current + direction + featuredProjects.length) % featuredProjects.length);

  return (
    <section className="home-featured home-section" id="selected-work" aria-labelledby="work-heading">
      <div className="home-section-heading">
        <div><p className="home-eyebrow">A few things we’ve put into the world</p><h2 id="work-heading">Different brands.<br />Same creative energy.</h2></div>
        <span className="creative-sticker sticker-black" aria-hidden="true">@selectedwork</span>
      </div>
      <div className={`featured-stage featured-stage-${project.theme}`} style={project.accent ? { '--website-accent': project.accent } as CSSProperties : undefined}>
        <Link className="featured-art" href={`/work/${project.slug}`} aria-label={`View ${project.title}`} key={project.slug}>
          {project.theme === 'catalog' ? <CatalogArtwork art={{ id: project.slug, kind: 'catalog', src: `/media/${project.image}`, alt: project.alt, href: `/work/${project.slug}`, label: project.title, accent: project.accent, spreadSrc: project.gallery[0] ? `/media/${project.gallery[0].image}` : undefined, spreadAlt: project.gallery[0]?.alt }} featured sizes="(max-width: 767px) 60vw, 500px" /> : project.theme === 'website' ? <div className="featured-website-browser"><div className="featured-browser-toolbar" aria-hidden="true"><i /><i /><i /><span>{project.title}</span></div><div className="featured-website-screen"><Image src={`/media/${project.image}`} alt={project.alt} fill sizes="(max-width: 767px) 90vw, 1100px" /></div></div> : project.theme === 'bannucci' ? <>
            <div className="featured-browser"><div className="featured-browser-toolbar"><i /><i /><i /><span>bannucci.com</span></div><Image src={`/media/${project.image}`} width={1600} height={816} alt={project.alt} sizes="(max-width: 767px) 80vw, 66vw" /></div>
            <Image className="featured-catalog" src="/media/bannucci-catalog.webp" width={495} height={700} alt="Bannucci Product Catalog 2026" sizes="(max-width: 767px) 27vw, 20vw" />
          </> : <Image className="featured-poster" src={`/media/${project.image}`} width={project.imageWidth || 1200} height={project.imageHeight || 1500} alt={project.alt} sizes="(max-width: 767px) 70vw, 46vw" />}
          <span className="featured-project-label">{project.categories.join(' / ')}</span>
        </Link>
        <Link className="featured-view-link" href={`/work/${project.slug}`}>Explore project</Link>
        {projects.length > 1 && <div className="featured-controls"><button type="button" onClick={() => changeProject(-1)} aria-label="Previous project"><ChevronLeft size={20} /></button><button type="button" onClick={() => changeProject(1)} aria-label="Next project"><ChevronRight size={20} /></button></div>}
      </div>
      <div className="featured-caption" aria-live="polite" aria-atomic="true"><div><h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3><p>{project.headline}</p></div><Link className="home-simple-link" href="/work">All selected work</Link></div>
    </section>
  );
}

const serviceGroups: Service['group'][] = ['Brand', 'Marketing', 'Technology'];
const categoryIcons = { Brand: PenTool, Marketing: Megaphone, Technology: Globe2 };

export function CreativeServices({ projects }: { projects: Project[] }) {
  const folder = useRef<HTMLDivElement>(null);
  const artwork = creativeArtwork(projects);
  const [selected, setSelected] = useState<Service['group']>('Marketing');
  const matchingArtwork = artwork.filter(art => selected === 'Technology' ? art.kind === 'website' : selected === 'Marketing' ? art.kind === 'post' || art.kind === 'animation' : art.kind === 'catalog' || art.kind === 'design' || art.kind === 'post');
  const folderArtwork = matchingArtwork.length ? matchingArtwork : artwork;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % serviceGroups.length;
    else if (event.key === 'ArrowLeft') next = (index + serviceGroups.length - 1) % serviceGroups.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = serviceGroups.length - 1;
    else return;
    event.preventDefault();
    setSelected(serviceGroups[next]);
    tabRefs.current[next]?.focus();
  }
  useGSAP(() => {
    const media = gsap.matchMedia(folder);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.folder-artwork-card', { y: 28, opacity: 0, rotation: index => (index % 2 ? 5 : -5) }, { y: 0, opacity: 1, rotation: 0, duration: .65, stagger: .055, ease: 'power3.out', clearProps: 'transform,opacity' });
    });
    return () => media.revert();
  }, { scope: folder, dependencies: [selected], revertOnUpdate: true });
  const activeServices = services.filter(service => service.group === selected);
  return (
    <section className="home-services home-section" id="expertise" aria-labelledby="expertise-heading">
      <div className="home-services-intro" data-reveal>
        <span className="home-round-icon"><Layers3 size={25} strokeWidth={1.4} aria-hidden="true" /></span>
        <p className="home-eyebrow">Many disciplines. One shared vision.</p>
        <h2 id="expertise-heading">All the right pieces.<br />One creative partner.</h2>
        <p>From your first big idea to your next bold move. We connect the thinking, the making and the technology that brings it all to life.</p>
        <Link className="home-outline-pill" href="/services">Find your starting point</Link>
        <div className="home-icon-pile" aria-hidden="true"><PenTool /><Sparkles /><Globe2 /><Megaphone /><Layers3 /></div>
      </div>
      <div className="service-folder" ref={folder}>
        <div className="service-folder-tabs" role="tablist" aria-label="Explore service categories">
          {serviceGroups.map((group, index) => { const Icon = categoryIcons[group]; return <button key={group} ref={element => { tabRefs.current[index] = element; }} type="button" role="tab" id={`service-tab-${group.toLowerCase()}`} aria-selected={selected === group} aria-controls={`service-panel-${group.toLowerCase()}`} tabIndex={selected === group ? 0 : -1} onClick={() => setSelected(group)} onKeyDown={event => moveTab(event, index)}><Icon size={16} aria-hidden="true" />{group}</button>; })}
        </div>
        {serviceGroups.map(group => <div key={group} className="service-folder-panel" id={`service-panel-${group.toLowerCase()}`} role="tabpanel" aria-labelledby={`service-tab-${group.toLowerCase()}`} tabIndex={0} hidden={selected !== group}>
          {selected === group && <><p className="service-folder-description">{groupDescriptions[group]}</p>
            <div className="service-folder-artwork" aria-label={`${group} creative collection`}>{Array.from({ length: 6 }, (_, index) => folderArtwork[index % folderArtwork.length]).map((art, index) => <Link className="folder-artwork-card" href={art.href} key={`${group}-${index}`} aria-label={`Explore ${art.label}`}><ArtworkImage art={art} sizes="(max-width: 767px) 29vw, 170px" /></Link>)}</div>
            <div className="creative-service-links">{activeServices.map(service => <Link href={`/services/${service.slug}`} key={service.slug}><ServiceIcon icon={service.icon} size={17} /><span>{service.name}</span></Link>)}</div>
          </>}

        </div>)}
      </div>
    </section>
  );
}
