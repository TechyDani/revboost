import type { Metadata } from 'next';
import { Asterisk, Compass, Globe2, Lightbulb, Mail, MessagesSquare, PenTool, Sparkles } from 'lucide-react';
import ContactForm from '@/components/contact-form';
import ContactMotion from '@/components/contact-motion';
import { AmbientMotionToggle } from '@/components/home-motion';
import { FAQ } from '@/components/shared';
import './contact.css';

export const metadata: Metadata = {
  title: 'Contact RevBoost | Start a Project',
  description: 'An idea, a new direction or a project ready to begin. Talk to RevBoost about branding, marketing and digital experiences. Based in Islamabad, working worldwide.',
  alternates: { canonical: '/contact' },
};

const nextSteps = [
  { title: 'We get to know the idea.', copy: 'We review your brief, your goals and where you’re starting. A little context helps us ask better questions.', icon: MessagesSquare },
  { title: 'We find the right direction.', copy: 'Together, we clarify what matters most and which creative, marketing or technical skills the project needs.', icon: Compass },
  { title: 'We agree on the next step.', copy: 'Scope, priorities and a practical way forward. You’ll know what we’re proposing before the work begins.', icon: PenTool },
];

export default function Contact() {
  return <ContactMotion>
    <section className="contact-creative-hero contact-shell" aria-labelledby="contact-title">
      <div className="contact-hero-copy"><p className="contact-eyebrow">A new idea. A good place to start.</p><h1 id="contact-title">Good things<br />start with<br />a <span className="contact-hello">hello<span className="contact-title-dot">.</span></span></h1><p className="contact-hero-description">A thought on a napkin. A brand ready for its next chapter.<br className="contact-desktop-break" /> We’d love to hear what you have in mind.</p><a className="contact-pill" href="#project-enquiry">Tell us about your project</a></div>
      <div className="contact-hero-art" aria-hidden="true">
        <div className="contact-art-orbit contact-art-orbit-one" /><div className="contact-art-orbit contact-art-orbit-two" />
        <span className="contact-art-spark"><Asterisk strokeWidth={1} /></span>
        <div className="contact-envelope-drift"><div className="contact-envelope">
          <div className="contact-envelope-back" />
          <div className="contact-letter"><span className="contact-letter-to">A note to RevBoost</span><span className="contact-letter-star"><Sparkles size={28} strokeWidth={1.3} /></span><span className="contact-letter-message">A little thought.<br />A big possibility.</span><span className="contact-letter-line" /><span className="contact-letter-line contact-letter-line-short" /></div>
          <div className="contact-envelope-front" /><span className="contact-envelope-seal"><Asterisk size={33} strokeWidth={1.3} /></span>
        </div></div>
        <span className="contact-idea-chip contact-chip-mint"><Lightbulb size={16} />An idea worth sharing</span>
        <span className="contact-idea-chip contact-chip-lilac">Your next chapter</span>
        <span className="contact-art-caption">From your imagination. Into a conversation.</span>
      </div>
      <div className="contact-hero-foot"><span><Globe2 size={15} aria-hidden="true" />Islamabad, Pakistan · Working worldwide</span><AmbientMotionToggle /></div>
    </section>

    <section className="contact-enquiry-section" aria-labelledby="enquiry-heading">
      <div className="contact-shell contact-enquiry-layout">
        <aside className="contact-enquiry-aside">
          <div data-contact-reveal><p className="contact-eyebrow">Your next chapter</p><h2 id="enquiry-heading">A small brief.<br />A good <em>beginning.</em></h2><p className="contact-aside-description">Tell us what you want to achieve, what’s already in place and when you’d like to begin. You don’t need to have every detail figured out.</p></div>
          <a className="contact-email-block" href="mailto:info@revboost.com"><span className="contact-small-icon"><Mail size={22} strokeWidth={1.3} aria-hidden="true" /></span><span><span className="contact-email-caption">More of an email person?</span><strong>info@revboost.com</strong><span className="contact-email-note">Send the idea, the brief or the first question.</span></span></a>
          <div className="contact-world-note"><div className="contact-mini-globe" aria-hidden="true"><Globe2 size={86} strokeWidth={.6} /><span><Asterisk size={25} strokeWidth={1.2} /></span></div><div><span className="contact-eyebrow">Close collaboration. Wherever you are.</span><p>Based in Islamabad.<br /><strong>Creating across borders.</strong></p></div></div>
          <div className="contact-aside-bottom"><Sparkles size={18} strokeWidth={1.2} aria-hidden="true" /><p>Brand, marketing or technology.<br />Let’s connect the right pieces.</p></div>
        </aside>
        <div className="contact-enquiry-card"><span className="contact-form-corner" aria-hidden="true"><Asterisk size={31} strokeWidth={1} /></span><ContactForm /></div>
      </div>
    </section>

    <section className="contact-next contact-shell" aria-labelledby="contact-next-heading"><div className="contact-next-heading" data-contact-reveal><p className="contact-eyebrow">From first hello to a clear plan</p><h2 id="contact-next-heading">And then,<br /><span>we take it from there.</span></h2><p>A conversation first.<br />A considered way forward.</p></div><div className="contact-next-line" aria-hidden="true"><span /></div><div className="contact-next-grid">{nextSteps.map(step => { const Icon = step.icon; return <article key={step.title} data-contact-reveal><span className="contact-step-icon"><Icon size={25} strokeWidth={1.3} aria-hidden="true" /></span><h3>{step.title}</h3><p>{step.copy}</p></article>; })}</div></section>

    <section className="contact-questions contact-shell" aria-labelledby="contact-questions-heading"><div data-contact-reveal><p className="contact-eyebrow">Before we begin</p><h2 id="contact-questions-heading">A little clarity.<br />A lot of possibility.</h2><p>Starting something new comes with questions.<br />Here are a few good places to begin.</p></div><FAQ items={[
      ['Do I need a finished brief?', 'No. Tell us what you know about your goals, audience and starting point. We can use that first conversation to clarify the project together.'],
      ['Can we work together remotely?', 'Yes. RevBoost is based in Islamabad and works with businesses worldwide. We agree on communication, review times and responsibilities around the project.'],
      ['What if I need more than one service?', 'Choose “Multiple services” in the form and tell us what you have in mind. If you’re still exploring, choose “Not sure yet” and we’ll help identify a starting point.'],
    ]} /></section>

    <section className="contact-signoff" aria-labelledby="contact-signoff-heading"><div className="contact-shell"><div className="contact-signoff-top"><p className="contact-eyebrow">Big ideas start somewhere.</p><a href="#project-enquiry" className="contact-signoff-link">Let’s make yours happen<span>+</span></a></div><h2 id="contact-signoff-heading">Let’s <em>talk.</em><span className="contact-signoff-star" aria-hidden="true"><Asterisk strokeWidth={.9} /></span></h2><div className="contact-signoff-bottom"><span>Independent minds. Connected creativity.</span><a href="mailto:info@revboost.com">info@revboost.com</a></div></div></section>
  </ContactMotion>;
}
