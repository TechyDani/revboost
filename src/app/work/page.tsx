import type {Metadata} from 'next';
import Link from '@/components/link';
import WorkFilter from '@/components/work-filter';
import {Eyebrow,ProjectCTA} from '@/components/shared';
import {visibleProjects,portfolioPreview} from '@/content/work';
export const metadata:Metadata={title:'Selected Work',description:'Explore selected websites, brand identities and creative work from the portfolio of Danyal Khan.',alternates:{canonical:'/work'}};
export default function Work(){return <><section className="container page-hero work-hero"><Eyebrow>Ideas, made real</Eyebrow><h1>Selected work<span className="blue">.</span></h1><div className="page-hero-bottom"><p>Websites, brand identities and campaigns.<br/>A closer look at the thinking behind the work.</p><div className="actions"><a className="button" href="#projects">Explore projects</a><Link href="/contact#project-enquiry" className="text-link">Start a project<span className="link-line"/></Link></div></div></section><section className="container section section-top-small" id="projects"><WorkFilter projects={visibleProjects}/>{portfolioPreview&&<p className="portfolio-credit">Private portfolio preview · Original work by Danyal Khan. Project credits and client-use permissions are being confirmed.</p>}</section><ProjectCTA/></>}
