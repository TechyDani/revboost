import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from '@/components/link';
import { Compass, Layers3, Megaphone, Plus, Sparkles, Workflow } from 'lucide-react';
import { FAQ, ServiceIcon } from '@/components/shared';
import { ArtworkImage } from '@/components/creative-artwork';
import { ServicesMotion, ServicesNav } from '@/components/services-motion';
import { creativeArtwork, type CreativeArtwork } from '@/content/creative-artwork';
import { commonFaqs, services, stages, type Service } from '@/content/services';
import { visibleProjects } from '@/content/work';
import '../website-artwork.css';
import './services.css';

export const metadata: Metadata = {
  title: 'Marketing, Branding & Development Services',
  description: 'Start with one service or connect marketing, brand and technology around the same business goal.',
  alternates: { canonical: '/services' },
};

const disciplines: { group: Service['group']; title: string; intro: string; note: string; artwork: string[]; tags: string[] }[] = [
  { group: 'Brand', title: 'A little more you.', intro: 'Find the voice, identity and visual world that make your business feel unmistakably yours.', note: 'Identity, carried through to the details.', artwork: ['project-bannucci-catalog', 'post-zar-mahal-pashmina'], tags: ['Identity', 'Guidelines', 'Design systems'] },
  { group: 'Marketing', title: 'Give good ideas an audience.', intro: 'Connect what you say, where you show up and how people take the next step.', note: 'Content with a point of view.', artwork: ['post-crunchies-eid', 'animation-oneshop'], tags: ['Content', 'Campaigns', 'Search'] },
  { group: 'Technology', title: 'Make the next step effortless.', intro: 'Useful websites, apps and software, built around the people who use them.', note: 'Thoughtful design. Working technology.', artwork: ['project-pro-consulting', 'project-bannucci-llc'], tags: ['Websites', 'Apps', 'Software'] },
];
const pairings = [
  { title: 'Find your voice.\nBuild your presence.', groups: ['Brand', 'Technology'], text: 'Bring your identity and website together, so every interaction feels like the same business.', service: 'branding' },
  { title: 'Make the content.\nStart the conversation.', groups: ['Marketing', 'Marketing'], text: 'Connect social content and Meta campaigns around a clear offer and the audience it matters to.', service: 'social-media-marketing' },
  { title: 'Create the destination.\nHelp people find it.', groups: ['Technology', 'Marketing'], text: 'Pair a useful website with search content and technical foundations that make it easier to discover.', service: 'website-development' },
];

function ArtCard({ art, className = '', priority = false }: { art: CreativeArtwork; className?: string; priority?: boolean }) {
  return <Link className={`services-artwork ${className}`} href={art.href.startsWith('#') ? `/${art.href}` : art.href} aria-label={`Explore ${art.label}`}><ArtworkImage art={art} sizes="(max-width: 767px) 45vw, 280px" priority={priority} /></Link>;
}

export default function Services() {
  const artwork = creativeArtwork(visibleProjects);
  const findArtwork = (id: string) => artwork.find(art => art.id === id)!;
  const processIcons = [Compass, Layers3, Sparkles, Workflow];
  return <ServicesMotion>
    <section className="services-hero services-shell" aria-labelledby="services-title">
      <div className="services-hero-copy">
        <p className="services-eyebrow">Independent minds. Connected expertise.</p>
        <h1 id="services-title">Your next move.<br /><span>Made together.</span><Sparkles className="services-title-spark" strokeWidth={1.2} aria-hidden="true" /></h1>
        <p className="services-hero-description">A new identity. A bigger conversation. A better digital experience.<br className="services-desktop-break" /> Start with what you need. We’ll bring the right pieces together.</p>
        <Link className="services-button" href="/contact#project-enquiry">Let’s make something</Link>
      </div>
      <div className="services-hero-gallery" aria-label="Brand, marketing and technology work">
        {disciplines.map((discipline, index) => <div className={`services-hero-tile services-tone-${discipline.group.toLowerCase()}`} key={discipline.group}>
          <a className="services-tile-heading" href={`#${discipline.group.toLowerCase()}`}><span>{discipline.group}</span><span className="services-round-plus"><Plus size={19} aria-hidden="true" /></span></a>
          <div className="services-tile-artwork">{discipline.artwork.map((id, artIndex) => <ArtCard key={id} art={findArtwork(id)} className={`services-hero-art services-hero-art-${artIndex}`} priority={index < 2} />)}</div>
          <a className="services-tile-caption" href={`#${discipline.group.toLowerCase()}`}>{discipline.note}</a>
        </div>)}
      </div>
      <div className="services-hero-footnote"><span>One connected creative team.</span><span>Brand thinking. Bold making. Useful technology.</span></div>
    </section>

    <ServicesNav />

    <div className="services-shell services-directory" id="service-groups">
      {disciplines.map(discipline => <section className={`service-chapter services-tone-${discipline.group.toLowerCase()}`} id={discipline.group.toLowerCase()} key={discipline.group} aria-labelledby={`${discipline.group.toLowerCase()}-heading`} tabIndex={-1}>
        <div className="services-chapter-intro">
          <p className="services-eyebrow">{discipline.group} / Our expertise</p>
          <h2 id={`${discipline.group.toLowerCase()}-heading`}>{discipline.title}</h2>
          <p className="services-chapter-description">{discipline.intro}</p>
          <div className="services-chapter-tags">{discipline.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="services-chapter-collage">{discipline.artwork.map((id, index) => <ArtCard key={id} art={findArtwork(id)} className={`services-chapter-art services-chapter-art-${index}`} />)}<span className="services-sticker" aria-hidden="true">@connectedcreativity</span></div>
        </div>
        <div className="services-chapter-list">{services.filter(service => service.group === discipline.group).map(service => <article className="services-offering" key={service.slug} data-services-reveal>
          <div className="services-offering-heading"><span className="services-offering-icon"><ServiceIcon icon={service.icon} size={25} /></span><h3><Link href={`/services/${service.slug}`}>{service.name}</Link></h3></div>
          <p>{service.description}</p>
          <ul>{service.included.slice(0, 2).map(item => <li key={item}>{item}</li>)}</ul>
          <Link className="services-text-link" href={`/services/${service.slug}`}>Explore {service.name.toLowerCase()}</Link>
        </article>)}<Link className="services-chapter-enquiry" href={`/contact?service=${discipline.group === 'Brand' ? 'branding' : 'multiple-services'}#project-enquiry`}>Something in mind? Let’s find the right scope.<Plus size={18} aria-hidden="true" /></Link></div>
      </section>)}
    </div>

    <section className="services-connections" aria-labelledby="connections-heading">
      <div className="services-shell">
        <div className="services-section-heading" data-services-reveal><p className="services-eyebrow">Better, together</p><h2 id="connections-heading">Good on their own.<br /><span>Better, connected.</span></h2><p>You don’t need to figure out every moving part.<br />We’ll help connect the work around your next goal.</p></div>
        <div className="services-pairings">{pairings.map(pairing => <article className="services-pairing" key={pairing.title} data-services-reveal><div className="services-pairing-tags">{pairing.groups.map((group, index) => <span key={`${group}-${index}`} className={`services-tone-${group.toLowerCase()}`}>{index > 0 && <Plus size={13} aria-hidden="true" />}{index === 1 && pairing.groups[0] === group ? 'Meta Ads' : group === 'Marketing' && index === 0 ? 'Social content' : group}</span>)}</div><h3>{pairing.title.split('\n').map(line => <span key={line}>{line}</span>)}</h3><p>{pairing.text}</p><Link href={`/contact?service=multiple-services#project-enquiry`} className="services-text-link">Discuss this combination</Link></article>)}</div>
      </div>
    </section>

    <section className="services-shell services-process" aria-labelledby="process-heading">
      <div className="services-section-heading" data-services-reveal><p className="services-eyebrow">From first conversation to next chapter</p><h2 id="process-heading">Clear steps.<br />Room for good ideas.</h2></div>
      <div className="services-process-grid">{stages.map((stage, index) => { const Icon = processIcons[index]; return <article key={stage.name} data-services-reveal><span className="services-process-icon" style={{ '--process-color': ['var(--blue-soft)', 'var(--orange-tint)', 'var(--blue-tint)', 'var(--orange-soft)'][index] } as CSSProperties}><Icon size={27} strokeWidth={1.3} aria-hidden="true" /></span><h3>{stage.name}</h3><p>{stage.body}</p><span className="services-process-deliverable">{stage.deliverable}</span></article>; })}</div>
    </section>

    <section className="services-shell services-faq" aria-labelledby="faq-heading"><div data-services-reveal><p className="services-eyebrow">A little clarity</p><h2 id="faq-heading">Good questions.<br />Honest answers.</h2><p>Have something more specific in mind?<br /><Link href="/contact#project-enquiry" className="services-text-link">Tell us what you’re thinking</Link></p></div><FAQ items={commonFaqs} /></section>

    <section className="services-shell services-closing" aria-labelledby="services-closing-heading"><div className="services-closing-copy" data-services-reveal><span className="services-eyebrow">Your next chapter starts here</span><h2 id="services-closing-heading">Bring the ambition.<br /><span>We’ll bring the ideas.</span></h2><Link className="services-button" href="/contact#project-enquiry">Let’s talk about your project</Link></div><div className="services-closing-symbols" aria-hidden="true"><Sparkles /><Megaphone /><Layers3 /></div><span className="services-sticker" aria-hidden="true">@madebyrevboost</span></section>
  </ServicesMotion>;
}
