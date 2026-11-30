import type { Metadata } from 'next';
import Image from 'next/image';
import { Asterisk, Code2, Globe2, GraduationCap, PenTool, Play, Sparkles } from 'lucide-react';
import AboutMotion from '@/components/about-motion';
import { AmbientMotionToggle } from '@/components/home-motion';
import { ArtworkImage } from '@/components/creative-artwork';
import { creativeArtwork } from '@/content/creative-artwork';
import { visibleProjects } from '@/content/work';
import './about.css';
import '../website-artwork.css';

export const metadata: Metadata = {
  title: 'About RevBoost | Meet Danyal Khan, Founder & CEO',
  description: 'Meet Danyal Khan, founder and CEO of RevBoost. Creative direction, branding, motion and digital experiences, brought together in Islamabad and shared worldwide.',
  alternates: { canonical: '/about' },
};

const experience = [
  { company: 'RevBoost', role: 'Founder & CEO', period: 'Present', detail: 'Connecting creative direction, marketing and digital experiences around business goals.' },
  { company: 'Digi Aura 360', role: 'Associate Creative Director', period: '2023 — Present' },
  { company: 'Abdullah City', role: 'Senior Graphic Designer / Video Editor', period: '2024 — 2025' },
  { company: 'Meta Tech', role: 'Web Developer / Graphic Designer', period: '2023 — 2024' },
  { company: 'Digital Crew', role: 'Web Developer / UI Designer / Video Editor', period: '2022 — 2023' },
  { company: 'Al-Akhtar', role: 'Web Developer / Graphic Designer', period: '2021 — 2022' },
];

const disciplines = [
  { name: 'Design.', label: 'Identity & visual communication', copy: 'A recognisable identity. A clear message. Visual work that feels like your brand at every touchpoint.', tools: 'Illustrator · Photoshop · Figma · Canva', href: '/services/branding', link: 'Explore brand & design', ids: ['post-zar-mahal-pashmina', 'project-bannucci-catalog'], icon: PenTool, tone: 'sage' },
  { name: 'Motion.', label: 'Animation & moving stories', copy: 'A story told through timing, rhythm and movement. From a short campaign film to a world with its own personality.', tools: 'After Effects · Premiere Pro · CapCut', href: '/work?category=Creative+%26+Motion#projects', link: 'Watch the motion collection', ids: ['animation-wallinks-stickman', 'animation-oneshop'], icon: Play, tone: 'peach' },
  { name: 'Digital.', label: 'Websites & digital experiences', copy: 'Thoughtful interfaces backed by practical development. Built to help people find their way and take the next step.', tools: 'Next.js · WordPress · Flutter', href: '/services/website-development', link: 'Explore web & development', ids: ['project-pro-consulting', 'project-bannucci-llc'], icon: Code2, tone: 'lilac' },
];

export default function About() {
  const artwork = creativeArtwork(visibleProjects);
  return <AboutMotion>
    <section className="about-founder-intro" aria-labelledby="founder-name">
      <div className="about-reference-frame">
        <span className="about-frame-pin about-pin-left" aria-hidden="true" /><span className="about-frame-pin about-pin-right" aria-hidden="true" />
        <div className="about-intro-topline"><p>Behind the ideas. Behind RevBoost.</p><a href="#our-story">Meet the founder</a></div>
        <h1 id="founder-name" className="about-founder-name"><span>Danyal</span><span>Khan<span className="about-name-period">.</span></span></h1>
        <div className="about-portrait-cluster">
          <div className="about-portrait-parallax"><div className="about-portrait-card">
            <span className="about-portrait-halo" aria-hidden="true" />
            <Image className="about-founder-photo" src="/media/team/danyal-khan.webp" width={1254} height={1254} alt="Danyal Khan, founder and CEO of RevBoost" priority sizes="(max-width: 767px) 330px, 440px" />
          </div></div>
          <div className="about-role-anchor about-role-founder"><span className="about-floating-label">Founder</span></div>
          <div className="about-role-anchor about-role-ceo"><span className="about-floating-label">CEO</span></div>
          <div className="about-role-anchor about-role-name"><span className="about-floating-label">Danyal Khan</span></div>
          <span className="about-portrait-star" aria-hidden="true"><Asterisk strokeWidth={1.2} /></span>
        </div>
        <div className="about-founder-note">
          <p className="about-note-intro">Now, a little about the person behind it all…</p>
          <p className="about-personal-note">A creative mind. A builder at heart.<br />Bringing design, motion and technology together<br className="about-desktop-break" /> to give ambitious ideas a place in the world.</p>
          <div className="about-intro-actions"><a className="about-pill" href="#our-story">A little more about us</a><a className="about-subtle-link" href="https://www.behance.net/danyalkhan34" target="_blank" rel="noopener noreferrer">Follow the creative journey</a></div>
        </div>
        <div className="about-intro-foot"><span><Globe2 size={15} aria-hidden="true" />Islamabad, Pakistan · Working worldwide</span><AmbientMotionToggle /></div>
      </div>
    </section>

    <section className="about-story about-shell about-section" id="our-story" aria-labelledby="story-heading" tabIndex={-1}>
      <div className="about-story-aside" data-about-reveal><p className="about-eyebrow">The person. The purpose.</p><h2 id="story-heading">Different disciplines.<br />One curious mind.</h2><span className="about-small-mark" aria-hidden="true"><Sparkles size={38} strokeWidth={1.2} /></span></div>
      <div className="about-story-copy"><p className="about-scroll-statement">RevBoost starts with a simple belief: the idea, the design and the digital experience should all move in the same direction.</p><div data-about-reveal><p>Danyal Khan is a multidisciplinary creative and the founder and CEO of RevBoost. Based in Islamabad, his practice spans visual identity, creative direction, motion, UI design, web development and digital strategy.</p><p>That mix shapes the way we work as an agency. We look at the business first, give the idea a clear visual language, and bring the right creative and technical skills together to carry it through.</p><a className="about-text-link" href="https://danyal-portfolio-nine.vercel.app/about" target="_blank" rel="noopener noreferrer">Explore Danyal’s personal portfolio</a></div></div>
    </section>

    <section className="about-practice" aria-labelledby="practice-heading">
      <div className="about-practice-viewport"><div className="about-shell">
        <div className="about-practice-heading"><p className="about-eyebrow">The thinking behind the making</p><h2 id="practice-heading">Different ways to create.<br /><span>One connected direction.</span></h2></div>
        <div className="about-discipline-stage">{disciplines.map((discipline, index) => { const Icon = discipline.icon; return <article className={`about-discipline-scene about-tone-${discipline.tone}`} key={discipline.name} data-discipline={index} data-motion-scene aria-labelledby={`discipline-${index}`}>
          <div className="about-discipline-copy"><span className="about-discipline-icon"><Icon size={24} strokeWidth={1.3} aria-hidden="true" /></span><p className="about-eyebrow">{discipline.label}</p><h3 id={`discipline-${index}`}>{discipline.name}</h3><p>{discipline.copy}</p><a className="about-light-link" href={discipline.href}>{discipline.link}<span aria-hidden="true">+</span></a><p className="about-toolkit">A few tools behind the craft<br /><span>{discipline.tools}</span></p></div>
          <div className="about-discipline-art">{discipline.ids.map((id, i) => { const art = artwork.find(item => item.id === id); return art ? <a href={art.kind === 'animation' ? '/work?category=Creative+%26+Motion#projects' : art.href} className={`about-art-card about-art-card-${i}`} key={id} aria-label={`Explore ${art.label}`}><ArtworkImage art={art} animate sizes="(max-width: 767px) 45vw, 340px" /></a> : null; })}<span className="about-art-caption">A little of the work. A lot of the thinking.</span></div>
        </article>; })}</div>
        <nav className="about-practice-progress" aria-label="Explore creative disciplines"><button type="button" data-chapter="0" aria-pressed="true">Design</button><i aria-hidden="true" /><button type="button" data-chapter="1" aria-pressed="false">Motion</button><i aria-hidden="true" /><button type="button" data-chapter="2" aria-pressed="false">Digital</button><div className="about-practice-progress-line" aria-hidden="true" /></nav>
        <div className="about-practice-motion-control"><AmbientMotionToggle /></div>
      </div></div>
    </section>

    <section className="about-experience about-shell about-section" aria-labelledby="experience-heading">
      <div className="about-experience-intro" data-about-reveal><p className="about-eyebrow">A few chapters along the way</p><h2 id="experience-heading">Every role.<br />A new perspective.</h2><p>From hands-on design and development to creative direction and building RevBoost. Each chapter adds something to the way we see the next brief.</p><div className="about-education"><GraduationCap size={26} strokeWidth={1.3} aria-hidden="true" /><p>A technical foundation.<br /><strong>BS in Computer Science</strong><span>Islamia College Peshawar</span></p></div></div>
      <div className="about-experience-list"><div className="about-experience-line" aria-hidden="true"><span /></div>{experience.map(item => <article className="about-experience-row" key={item.company} data-about-reveal><span className="about-experience-node" aria-hidden="true" /><p className="about-experience-period">{item.period}</p><h3>{item.company}</h3><p className="about-experience-role">{item.role}</p>{item.detail && <p className="about-experience-detail">{item.detail}</p>}</article>)}</div>
    </section>

    <section className="about-principles about-shell" aria-labelledby="principles-heading"><div className="about-principles-heading" data-about-reveal><p className="about-eyebrow">The way we work</p><h2 id="principles-heading">Good people.<br />Considered work.</h2></div><div className="about-principles-list">{[
      ['Start with a reason.', 'Understand the business and the people it serves. Let that understanding shape the creative direction.'],
      ['Stay close to the details.', 'The words, the spacing, the timing and the way it works. Each choice contributes to the whole experience.'],
      ['Make it a shared journey.', 'Clear conversations, thoughtful reviews and a team that keeps you involved from the first brief to the final handover.'],
    ].map(([title, copy]) => <article key={title} data-about-reveal><Asterisk size={24} strokeWidth={1.2} aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>

    <section className="about-closing" aria-labelledby="about-closing-heading"><div className="about-shell"><span className="about-closing-star" aria-hidden="true"><Asterisk strokeWidth={.8} /></span><p className="about-eyebrow" data-about-reveal>Your idea. Our next chapter.</p><h2 id="about-closing-heading" data-about-reveal>Let’s make<br />something <em>matter.</em></h2><p data-about-reveal>A new brand, a fresh perspective, a digital experience.<br />Good things start with a conversation.</p><div className="about-closing-actions" data-about-reveal><a className="about-pill" href="/contact#project-enquiry">Let’s talk about your idea</a><a className="about-subtle-link" href="/work">Explore our work</a></div><div className="about-closing-bottom"><span>Independent minds. Connected creativity.</span><a href="mailto:info@revboost.com">info@revboost.com</a></div></div></section>
  </AboutMotion>;
}
