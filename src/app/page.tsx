import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/link';
import { Compass, Globe2, Layers3, Orbit, Plus, ScanLine, Sparkles } from 'lucide-react';
import { Eyebrow, FAQ, ServiceIcon, WorldGraphic } from '@/components/shared';
import { visibleProjects, portfolioPreview } from '@/content/work';
import { commonFaqs, groups, groupDescriptions, services, stages } from '@/content/services';
import { clients } from '@/content/clients';
import AnimationShowcase from '@/components/animation-showcase';
import './home.css';

export const metadata: Metadata = {
  title: 'RevBoost | Marketing Agency in Pakistan',
  description: 'Marketing, brand and technology. Connected by RevBoost to move your business forward, in Pakistan and around the world.',
  alternates: { canonical: '/' },
};

const stageIcons = [Compass, Layers3, ScanLine, Orbit];

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-art" aria-hidden="true">
          <Image src="/media/hero-ribbon.webp" width={1200} height={900} priority sizes="(max-width: 767px) 100vw, 65vw" alt="" />
        </div>
        <div className="home-hero-grid" aria-hidden="true" />
        <div className="container home-hero-inner">
          <div className="home-hero-kicker"><span>INDEPENDENT THINKING. CONNECTED EXECUTION.</span><Sparkles size={22} strokeWidth={1.25} aria-hidden="true" /></div>
          <h1 id="home-title" className="home-title">
            <span>Build what moves </span>
            <span>your business </span>
            <span className="home-title-accent">forward<span className="home-title-stop">.</span></span>
          </h1>
          <div className="home-hero-copy">
            <p>RevBoost connects marketing, design and development for businesses in Pakistan and around the world.</p>
            <div className="home-actions">
              <Link href="/contact#project-enquiry" className="button home-button-orange">Start a project</Link>
              <Link href="/work" className="home-quiet-link">View selected work</Link>
            </div>
          </div>
          <div className="home-art-caption" aria-hidden="true"><span className="home-mini-loop">∞</span><span>Different disciplines.<br />One direction.</span></div>
          <div className="home-hero-footer">
            <span><Globe2 size={16} aria-hidden="true" /> Islamabad, Pakistan · Working worldwide</span>
            <a href="#selected-work">Explore the work <span className="home-scroll-track" aria-hidden="true" /></a>
            <span className="home-disciplines">Marketing <i /> Brand <i /> Technology</span>
          </div>
        </div>
      </section>

      <section className="container home-clients" aria-labelledby="clients-heading" data-reveal>
        <div className="home-clients-heading">
          <div><Eyebrow>In good company</Eyebrow><h2 id="clients-heading">Different brands.<br />Shared ambition.</h2></div>
          <p>A few of the businesses we’ve worked with.<br />Across industries. Across possibilities.</p>
        </div>
        <div className="home-client-grid">
          {clients.map(client => (
            <div className={`home-client home-client-${client.slug}`} key={client.slug}>
              <div className="home-client-image"><Image src={client.src} width={client.width} height={client.height} alt={`${client.name} logo`} sizes="(max-width: 639px) 38vw, (max-width: 1023px) 24vw, 15vw" /></div>
              <span>{client.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container home-section home-work" id="selected-work" aria-labelledby="work-heading">
        <div className="home-section-heading" data-reveal>
          <div><Eyebrow>Ideas into the world</Eyebrow><h2 id="work-heading">See the work<br />in action<span className="blue">.</span></h2></div>
          <div><p>Thoughtful design. Useful experiences.<br />A closer look at what we make.</p><Link className="home-underlined-link" href="/work">Explore all work</Link></div>
        </div>
        <div className="home-work-grid">
          {visibleProjects.map((project, index) => (
            <article className={`home-project home-project-${project.theme} ${index === 0 ? 'home-project-featured' : ''}`} key={project.slug} data-reveal>
              <Link className="home-project-media" href={`/work/${project.slug}`} aria-label={`Explore ${project.title}`}>
                {project.theme === 'bannucci' ? <>
                  <div className="home-project-window"><div className="home-window-bar" aria-hidden="true"><i /><i /><i /><span>bannucci.com</span></div><Image src={`/media/${project.image}`} width={1600} height={816} alt={project.alt} sizes="(max-width: 767px) 90vw, 55vw" /></div>
                  <div className="home-project-catalog"><Image src="/media/bannucci-catalog.webp" width={500} height={700} alt="Bannucci 2026 product catalogue cover" sizes="(max-width: 767px) 25vw, 15vw" /></div>
                  <span className="home-project-art-label">DIGITAL MEETS PRINT.</span>
                </> : <Image src={`/media/${project.image.replace('.webp', '-card.webp')}`} width={1000} height={750} alt={project.alt} sizes="(max-width: 767px) 90vw, 40vw" />}
                <span className="home-project-open">Explore project <Plus size={17} aria-hidden="true" /></span>
              </Link>
              <div className="home-project-caption"><div><p>{project.categories.join(' / ')}</p><h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3></div><span>{index === 0 ? 'Website & product catalogue' : project.headline}</span></div>
            </article>
          ))}
        </div>
        {portfolioPreview && <p className="home-credit">Portfolio preview · Original work credited to Danyal Khan. Client-use approvals pending.</p>}
      </section>

      <AnimationShowcase />

      <section className="home-expertise" aria-labelledby="expertise-heading">
        <div className="container home-expertise-grid">
          <div className="home-expertise-intro" data-reveal>
            <Eyebrow>Built around your next move</Eyebrow>
            <h2 id="expertise-heading">Good on their own.<br /><span className="blue">Better together.</span></h2>
            <p>One focused project or a connected plan. We bring the right mix of marketing, brand and technology to what your business needs next.</p>
            <Link className="button" href="/services">Explore services</Link>
            <div className="home-connected-mark" aria-hidden="true"><span>M</span><i /><span>B</span><i /><span>T</span></div>
          </div>
          <div className="home-service-disclosures">
            {groups.map((group, index) => (
              <details className="home-service-group" name="home-services" key={group} open={index === 0}>
                <summary><span>{group}</span><span className="home-service-count">{services.filter(service => service.group === group).length} {services.filter(service => service.group === group).length === 1 ? 'service' : 'services'}</span><Plus size={23} strokeWidth={1.5} aria-hidden="true" /></summary>
                <div className="home-service-content"><p>{groupDescriptions[group]}</p><div>{services.filter(service => service.group === group).map(service => <Link href={`/services/${service.slug}`} key={service.slug}><ServiceIcon icon={service.icon} size={22} /><div><h3>{service.name}</h3><p>{service.headline}</p></div><span className="home-service-link-mark" aria-hidden="true">+</span></Link>)}</div></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="home-method" aria-labelledby="method-heading">
        <div className="container">
          <div className="home-section-heading" data-reveal><div><Eyebrow light>Clarity, from day one</Eyebrow><h2 id="method-heading">A clear process.<br />Room for possibility<span className="orange">.</span></h2></div><p>We keep you close to the work.<br />And keep the work close to your goals.</p></div>
          <div className="home-method-grid">{stages.map((stage, index) => { const Icon = stageIcons[index]; return <article key={stage.name} data-reveal><div className="home-method-icon"><Icon size={32} strokeWidth={1.25} /></div><h3>{stage.name}</h3><p>{stage.body}</p><span className="home-method-deliverable">{stage.deliverable}</span></article>; })}</div>
        </div>
      </section>

      <section className="container home-section home-about" aria-labelledby="about-heading" data-reveal>
        <div className="home-about-copy"><Eyebrow>Local roots. Open horizons.</Eyebrow><h2 id="about-heading">Based in Pakistan.<br /><span className="blue">Working worldwide.</span></h2><p>We work closely with your team to connect the work customers see with the systems behind it. Different time zones. The same shared ambition.</p><Link className="home-underlined-link" href="/about">Meet RevBoost</Link></div>
        <div className="home-about-world"><WorldGraphic /></div>
      </section>

      <section className="container home-section home-faq" aria-labelledby="faq-heading" data-reveal>
        <div><Eyebrow>A little more clarity</Eyebrow><h2 id="faq-heading">Before the<br />first hello<span className="blue">.</span></h2><p>Have something else in mind?<br /><a href="mailto:info@revboost.com">Let’s talk about it.</a></p></div><FAQ items={commonFaqs} />
      </section>

      <section className="home-final-cta" aria-labelledby="cta-heading">
        <div className="container home-final-inner" data-reveal><Eyebrow light>Every next chapter starts somewhere</Eyebrow><h2 id="cta-heading">Tell us what<br />you’re building<span>.</span></h2><div className="home-final-bottom"><p>A fresh idea. A new direction.<br />Let’s make your next move count.</p><Link className="button home-button-orange" href="/contact#project-enquiry">Start a project</Link><a className="home-final-email" href="mailto:info@revboost.com">info@revboost.com</a></div><span className="home-final-loop" aria-hidden="true">∞</span></div>
      </section>
    </div>
  );
}
