import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/link';
import { notFound } from 'next/navigation';
import { visibleProjects } from '@/content/work';
import { services } from '@/content/services';
import { Breadcrumbs, Eyebrow, ProjectCTA } from '@/components/shared';

export const dynamicParams = false;
export function generateStaticParams() { return visibleProjects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = visibleProjects.find(item => item.slug === slug);
  return { title: project ? `${project.title} Case Study` : 'Project not found', description: project?.description, alternates: { canonical: `/work/${slug}` }, robots: { index: project?.approval === 'approved', follow: true } };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = visibleProjects.find(item => item.slug === slug);
  if (!project) notFound();
  const related = services.find(service => service.slug === project.related)!;
  const next = visibleProjects[(visibleProjects.indexOf(project) + 1) % visibleProjects.length];
  return <>
    <section className="container detail-hero case-hero">
      <Breadcrumbs items={[{ label: 'Work', href: '/work' }, { label: project.title }]} />
      <Eyebrow>{project.categories.join(' / ')}</Eyebrow>
      <h1>{project.title}<span className="blue">.</span></h1>
      <div className="case-intro"><h2>{project.headline}</h2><p>{project.description}</p></div>
      <div className="case-meta"><span>Project credit<strong>{project.credit || 'Danyal Khan'}</strong></span><span>Discipline<strong>{project.categories.join(' / ')}</strong></span><span>Related service<Link href={`/services/${related.slug}`}>{related.name}</Link></span></div>
      {project.document && <div className="actions"><a className="button" href={`/media/${project.document.file}`} target="_blank" rel="noopener noreferrer">View full catalog ({project.document.pages} pages)</a><a className="text-link" href={`/media/${project.document.file}`} download>Download PDF · {project.document.size}<span className="link-line" /></a></div>}
      {project.approval === 'pending' && <p className="portfolio-credit">Portfolio preview · Original artwork and publication credit retained. Client-use approval pending.</p>}
    </section>
    <div className={`container case-full-image ${project.theme}`}><Image src={`/media/${project.image}`} width={project.imageWidth || 1600} height={project.imageHeight || 1000} priority alt={project.alt} sizes="100vw" /></div>
    <section className="container section case-editorial"><Eyebrow>The brief</Eyebrow><h2>{project.brief}</h2></section>
    <section className="scope-section section"><div className="container scope-grid"><div><Eyebrow>The approach</Eyebrow><h2>{project.theme === 'website' ? <>A clear path<br />through the business</> : <>Make the idea<br />work everywhere</>}<span className="blue">.</span></h2></div><p className="lead">{project.approach}</p></div></section>
    {project.gallery.length > 0 && <section className="container section"><div className="case-gallery">{project.gallery.map((image, index) => <figure id={image.id} key={image.image} className={index === 0 ? 'gallery-wide' : ''}><div><a className="case-gallery-image" href={`/media/${image.image}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${image.alt} at full size`}><Image src={`/media/${image.image}`} width={1200} height={1000} sizes="(max-width:767px) 100vw, 70vw" alt={image.alt} /></a></div><figcaption>{image.caption}</figcaption></figure>)}</div></section>}
    <section className="container section section-top-small scope-grid"><div><Eyebrow>The tangible work</Eyebrow><h2>What was<br />delivered<span className="blue">.</span></h2></div><div><ul className="delivered-list">{project.delivered.map(item => <li key={item}>{item}</li>)}</ul>{project.source && <a className="text-link" href={project.source} target="_blank" rel="noopener noreferrer">View the original project (external)<span className="link-line" /></a>}</div></section>
    {next && <section className="next-project"><div className="container"><Eyebrow>Keep exploring</Eyebrow><Link href={`/work/${next.slug}`}><h2>{next.title}<span className="blue">.</span></h2><span className="text-link">View next project<span className="link-line" /></span></Link></div></section>}
    <ProjectCTA />
  </>;
}
