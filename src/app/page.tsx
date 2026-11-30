import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/link';
import { Box, Compass, Globe2, Layers3, PenTool, Sparkles, WandSparkles } from 'lucide-react';
import { FAQ } from '@/components/shared';
import { CreativeHero, CreativeServices } from '@/components/creative-home';
import { HomeMotion, AmbientMotionToggle } from '@/components/home-motion';
import { CreativeManifesto, CreativeRibbon, CreativeStories, CreativeMosaic } from '@/components/creative-gallery-sections';
import { visibleProjects, portfolioPreview } from '@/content/work';
import { commonFaqs, stages } from '@/content/services';
import { clients } from '@/content/clients';
import AnimationShowcase from '@/components/animation-showcase';
import ContactForm from '@/components/contact-form';
import './home.css';
import './hero.css';
import './home-motion.css';
import './website-artwork.css';

export const metadata: Metadata = {
  title: 'RevBoost | Marketing Agency in Pakistan',
  description: 'Good ideas deserve to stand out. RevBoost brings strategy, design and technology together for brands in Pakistan and around the world.',
  alternates: { canonical: '/' },
};

const processIcons = [Compass, Layers3, WandSparkles, Sparkles];

export default function Home() {
  return (
    <HomeMotion>
      <CreativeHero projects={visibleProjects} />

      <section className="home-client-strip home-section" aria-labelledby="clients-heading">
        <p id="clients-heading">A little company we keep.</p>
        <div className="home-client-logos">{clients.slice(0, 6).map(client => <div key={client.slug}><Image src={client.src} width={client.width} height={client.height} alt={client.name} sizes="(max-width: 767px) 25vw, 130px" /></div>)}</div>
      </section>

      {portfolioPreview && visibleProjects.some(project => project.approval === 'pending') && <p className="home-portfolio-credit home-section">Additional branding and campaign preview artwork credited to Danyal Khan.</p>}

      <CreativeManifesto projects={visibleProjects} />
      <CreativeServices projects={visibleProjects} />
      <CreativeRibbon projects={visibleProjects} />
      <CreativeStories projects={visibleProjects} />

      <div className="home-motion-collection">
        <div className="home-motion-intro home-section" data-reveal><p className="home-eyebrow">Every frame has something to say</p><span className="creative-sticker sticker-blue" aria-hidden="true">@ideasinmotion</span></div>
        <AnimationShowcase />
      </div>

      <CreativeMosaic projects={visibleProjects} />

      <section className="home-process home-section" id="how-we-work" aria-labelledby="process-heading">
        <div className="home-section-heading" data-reveal><div><p className="home-eyebrow">A good process makes room for great ideas</p><h2 id="process-heading">Big-picture thinking.<br />Sleeves-rolled-up making.</h2></div><p>We stay curious, work closely with your team,<br className="home-desktop-break" /> and keep every moving part connected.</p></div>
        <div className="home-process-grid">{stages.map((stage, index) => { const Icon = processIcons[index]; return <article key={stage.name} data-reveal><span className={`home-process-icon home-process-icon-${index}`}><Icon size={28} strokeWidth={1.4} aria-hidden="true" /></span><h3>{stage.name}</h3><p>{stage.body}</p><span className="home-process-deliverable">{stage.deliverable}</span></article>; })}</div>
      </section>

      <section className="home-creative-banner home-section" aria-labelledby="banner-heading">
        <div className="home-banner-copy"><p className="home-eyebrow">Fresh perspectives. Shared ambition.</p><h2 id="banner-heading">Inspired by people.<br />Built for <span>what’s next.</span></h2><a className="home-pill" href="#project-enquiry">Make your next move</a></div>
        <div className="home-banner-marquee" aria-hidden="true"><div className="home-banner-marquee-track">{[0, 1].map(copy => <div className="home-banner-marquee-group" key={copy}><span>Inspired by people.</span><Sparkles /><span>Built for what’s next.</span><Box /></div>)}</div></div>
        <AmbientMotionToggle />
        <span className="home-banner-word" aria-hidden="true">create.</span>
        <div className="home-banner-icons" aria-hidden="true"><span><Box /></span><span><PenTool /></span><span><Globe2 /></span><span><Sparkles /></span><span><Layers3 /></span><span><Compass /></span></div>
        <span className="creative-sticker sticker-black banner-sticker" aria-hidden="true">@yournextbigthing</span>
      </section>

      <section className="home-faq home-section" aria-labelledby="faq-heading"><div data-reveal><p className="home-eyebrow">A few things you might be wondering</p><h2 id="faq-heading">Good questions.<br />Straight answers.</h2><p>Starting something new?<br />Here’s a little clarity.</p></div><FAQ items={commonFaqs} /></section>

      <section className="home-contact home-section" aria-labelledby="contact-heading"><div className="home-contact-intro" data-reveal><span className="creative-sticker sticker-mint" aria-hidden="true">@letsmakeithappen</span><p className="home-eyebrow">Every great project starts somewhere</p><h2 id="contact-heading">Yours starts<br />with a <span>hello.</span></h2><p>An idea on a napkin. A brand ready to grow.<br />A challenge you haven’t quite figured out.<br />We’d love to hear it.</p><a className="home-contact-email" href="mailto:info@revboost.com">info@revboost.com</a><span className="home-contact-location">Islamabad, Pakistan · Working worldwide</span></div><ContactForm /></section>
      <div className="home-signoff" aria-hidden="true">Good things ahead<span>✳</span></div>
    </HomeMotion>
  );
}
