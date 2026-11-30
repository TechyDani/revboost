import { animations } from '@/content/animations';
import { socialDesigns } from '@/content/social-designs';
import type { Project } from '@/content/work';

export type ArtworkKind = 'website' | 'catalog' | 'animation' | 'post' | 'design';
export type CreativeArtwork = {
  id: string; src: string; alt: string; href: string; label: string; kind: ArtworkKind;
  layout?: 'website' | 'poster'; accent?: string; fit?: 'cover' | 'contain'; videoSrc?: string; spreadSrc?: string; spreadAlt?: string;
};

export function creativeArtwork(projects: Project[]): CreativeArtwork[] {
  const projectArtwork: CreativeArtwork[] = projects.filter(project => project.slug !== 'social-media-design').map(project => ({
    id: `project-${project.slug}`, src: `/media/${project.thumbnail || project.image}`, alt: project.alt,
    href: `/work/${project.slug}`, label: project.title,
    kind: project.theme === 'website' ? 'website' : project.theme === 'catalog' ? 'catalog' : 'design',
    layout: project.theme === 'website' ? 'website' : 'poster', accent: project.accent,
    fit: project.theme === 'catalog' ? 'contain' : 'cover',
    ...(project.theme === 'catalog' && project.gallery[0] ? { spreadSrc: `/media/${project.gallery[0].image}`, spreadAlt: project.gallery[0].alt } : {}),
  }));
  const posts: CreativeArtwork[] = socialDesigns.map(design => ({
    id: `post-${design.id}`, src: `/media/${design.thumbnail}`, alt: design.alt,
    href: `/work/social-media-design#${design.id}`, label: `${design.brand} · ${design.format === 'menu' ? 'Menu' : design.format === 'flyer' ? 'Flyer' : 'Social post'}`,
    kind: 'post', layout: 'poster', accent: design.accent, fit: 'contain',
  }));
  const films: CreativeArtwork[] = animations.map(film => ({
    id: `animation-${film.slug}`, src: film.poster, alt: film.posterAlt,
    href: '#animations', label: `${film.title} · Animation`, kind: 'animation',
    layout: 'poster', accent: film.surface, fit: 'contain', videoSrc: film.src,
  }));
  // Interleave disciplines so a run of websites cannot crowd the creative galleries.
  const buckets = [posts, projectArtwork.filter(art => art.kind === 'website'), projectArtwork.filter(art => art.kind === 'catalog'), films, projectArtwork.filter(art => art.kind === 'design')];
  const mixed: CreativeArtwork[] = [];
  for (let index = 0; buckets.some(bucket => index < bucket.length); index++) {
    buckets.forEach(bucket => { if (bucket[index]) mixed.push(bucket[index]); });
  }
  return mixed;
}

export function heroArtwork(projects: Project[]): CreativeArtwork[] {
  const artwork = creativeArtwork(projects);
  const selectedIds = [
    'post-crunchies-eid', 'project-pro-consulting', 'project-bannucci-catalog',
    'animation-oneshop', 'animation-wallinks-stickman', 'post-zar-mahal-pashmina', 'project-bannucci-llc', 'post-timeout-cafe-arena',
  ];
  const selected = selectedIds.flatMap(id => { const art = artwork.find(item => item.id === id); return art ? [art] : []; });
  const selectedSet = new Set(selected.map(art => art.id));
  return [...selected, ...artwork.filter(art => !selectedSet.has(art.id))].slice(0, selectedIds.length);
}
