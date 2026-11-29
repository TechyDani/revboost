import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/link';
import { Asterisk, Globe2, Plus } from 'lucide-react';
import { FAQ } from '@/components/shared';
import { visibleProjects, portfolioPreview } from '@/content/work';
import { commonFaqs, groups, services, stages } from '@/content/services';
import { clients } from '@/content/clients';
import AnimationShowcase from '@/components/animation-showcase';
import ContactForm from '@/components/contact-form';
import './home.css';

export const metadata: Metadata = {
  title: 'RevBoost | Marketing Agency in Pakistan',
  description: 'RevBoost connects marketing, design and development for businesses in Pakistan and around the world. Explore the work and start your next project.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <div className="home-page design-page">
      <section className="design-hero" aria-labelledby="home-title">
        <div className="container design-hero-inner">
          <div className="design-hero-top"><span>Independent thinking. Connected execution.</span><span>Islamabad · Worldwide</span></div>
          <div className="design-hero-main">
            <p className="design-kicker">Marketing. Brand. Technology.</p>
            <h1 id="home-title">Build what moves <br /><span>your business forward.</span></h1>
            <p className="design-hero-description">RevBoost connects marketing, design and development for businesses in Pakistan and around the world.</p>
            <div className="design-hero-actions"><a className="button design-button-light" href="#project-enquiry">Start a project</a><a className="design-text-link" href="#selected-work">Explore the work <Plus size={18} aria-hidden="true" /></a></div>
          </div>
          <Asterisk className="design-hero-star" size={130} strokeWidth={1.05} aria-hidden="true" />
          <div className="design-hero-bottom"><span><Globe2 size={16} aria-hidden="true" /> Local roots. Open horizons.</span><a href="#selected-work">Scroll to discover</a><span>Creative work. Connected thinking.</span></div>
        </div>
        <span className="design-hero-watermark" aria-hidden="true">revboost</span>
      </section>

      <section className="design-work" id="selected-work" aria-labelledby="work-heading">
        <div className="container design-work-layout">
          <div className="design-work-intro" data-reveal><p className="design-kicker">Selected projects</p><h2 id="work-heading">THE <br />WORK<span>.</span></h2><p>Websites, identities and campaigns. <br />Ideas made real.</p><Link className="design-text-link" href="/work">View all work <Plus size={18} aria-hidden="true" /></Link></div>
          <div className="design-project-list">
            {visibleProjects.map(project => (
              <article className={`design-project design-project-${project.theme}`} key={project.slug} data-reveal>
                <Link className="design-project-art" href={`/work/${project.slug}`} aria-label={`Explore ${project.title}`}>
                  {project.theme === 'bannucci' ? <>
                    <div className="design-site-preview"><div className="design-browser-bar" aria-hidden="true"><i /><i /><i /><span>bannucci.com</span></div><Image src={`/media/${project.image}`} width={1600} height={816} alt={project.alt} sizes="(max-width: 767px) 92vw, 64vw" /></div>
                    <Image className="design-catalog-preview" src="/media/bannucci-catalog.webp" width={500} height={700} alt="Bannucci Product Catalog 2026 cover" sizes="(max-width: 767px) 24vw, 17vw" />
                  </> : <Image src={`/media/${project.image}`} width={1200} height={1500} alt={project.alt} sizes="(max-width: 767px) 92vw, 64vw" />}
                  <span className="design-project-open">View project <Plus size={18} aria-hidden="true" /></span>
                </Link>
                <div className="design-project-info"><div className="design-project-disciplines">{project.categories.map(category => <span key={category}>{category}</span>)}</div><h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3><p>{project.headline}</p></div>
              </article>
            ))}
            {portfolioPreview && <p className="design-credit">Portfolio preview · Original work credited to Danyal Khan. Client-use approvals pending.</p>}
          </div>
        </div>
      </section>

      <AnimationShowcase />

      <section className="design-expertise" id="expertise" aria-labelledby="expertise-heading">
        <div className="container">
          <div className="design-section-heading" data-reveal><div><p className="design-kicker">Connected by design</p><h2 id="expertise-heading">GOOD ON THEIR OWN. <br /><span>BETTER TOGETHER.</span></h2></div><p>Start with one service or connect several around the same goal. We build around what your business needs next.</p></div>
          <div className="design-service-list">
            {groups.flatMap(group => services.filter(service => service.group === group).map(service => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="design-service-row"><span className="design-service-category">{group}</span><h3>{service.name}</h3><span className="design-service-plus" aria-hidden="true"><Plus size={26} strokeWidth={1.3} /></span></Link>
            )))}
          </div>
        </div>
      </section>

      <section className="design-clients" aria-labelledby="clients-heading">
        <div className="container"><div className="design-clients-heading" data-reveal><h2 id="clients-heading">IN GOOD <br /><span>COMPANY.</span></h2><p>A few of the businesses <br />we’ve worked with.</p></div><div className="design-client-grid">{clients.map(client => <div className={`design-client design-client-${client.slug}`} key={client.slug}><div><Image src={client.src} width={client.width} height={client.height} alt={`${client.name} logo`} sizes="(max-width: 639px) 35vw, (max-width: 1023px) 25vw, 15vw" /></div><span>{client.name}</span></div>)}</div></div>
      </section>

      <section className="design-about" aria-labelledby="about-heading">
        <div className="container"><div className="design-about-heading" data-reveal><p className="design-kicker">The thinking behind the work</p><h2 id="about-heading">Big-picture thinking. <br /><span>Hands-on execution.</span></h2></div><div className="design-about-copy"><p>Based in Islamabad, Pakistan. <br />Working worldwide.</p><div><p>We work closely with your team to connect the work customers see with the systems behind it. Clear priorities, shared ownership and a team that keeps you close to the work.</p><Link className="design-text-link" href="/about">Meet RevBoost <Plus size={18} aria-hidden="true" /></Link></div></div><div className="design-process">{stages.map(stage => <article key={stage.name} data-reveal><h3>{stage.name}</h3><p>{stage.body}</p><span>{stage.deliverable}</span></article>)}</div></div>
      </section>

      <section className="design-faq" aria-labelledby="faq-heading"><div className="container design-faq-layout" data-reveal><div><p className="design-kicker">Before we begin</p><h2 id="faq-heading">A FEW GOOD <br />QUESTIONS<span>.</span></h2></div><FAQ items={commonFaqs} /></div></section>

      <section className="design-contact" aria-labelledby="contact-heading"><div className="container design-contact-layout"><div className="design-contact-intro" data-reveal><p className="design-kicker">Start a project</p><h2 id="contact-heading">LET’S MAKE <br />YOUR NEXT <br /><span>MOVE.</span></h2><p>Tell us what you’re building. <br />We’ll find the right starting point.</p><a href="mailto:info@revboost.com" className="design-contact-email">info@revboost.com</a><span className="design-contact-location">Islamabad, Pakistan · Working worldwide</span></div><ContactForm /></div></section>
      <div className="design-signoff" aria-hidden="true">revboost<span>.</span></div>
    </div>
  );
}
