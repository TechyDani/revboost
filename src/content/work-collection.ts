import { animations, type Animation } from '@/content/animations';
import { creativeArtwork, type CreativeArtwork } from '@/content/creative-artwork';
import { socialDesigns } from '@/content/social-designs';
import type { Project } from '@/content/work';

export const workCategories = ['All', 'Web & Digital', 'Social Media', 'Print & Catalog', 'Branding', 'Marketing', 'Creative & Motion'] as const;
export type WorkCategory = typeof workCategories[number];
export type WorkCollectionItem = CreativeArtwork & { title: string; subtitle: string; categories: string[]; film?: Animation; fullImage?: string };

export function workCollection(projects: Project[]): WorkCollectionItem[] {
  const items = creativeArtwork(projects).map(art => {
    const project = projects.find(item => art.id === `project-${item.slug}`);
    const design = socialDesigns.find(item => art.id === `post-${item.id}`);
    const film = animations.find(item => art.id === `animation-${item.slug}`);
    return {
      ...art,
      href: film ? film.src : art.href,
      title: project?.title || design?.brand || film?.title || art.label,
      subtitle: project?.headline || design?.title || film?.subtitle || art.label,
      categories: project?.categories || (film ? ['Creative & Motion'] : ['Social Media', 'Marketing', ...(design?.format !== 'post' ? ['Print & Catalog'] : [])]),
      fullImage: project ? `/media/${project.image}` : undefined,
      film,
    };
  });
  const opening = ['project-bannucci-llc', 'post-zar-mahal-pashmina', 'animation-wallinks-stickman', 'post-crunchies-eid', 'project-bannucci-catalog', 'project-pro-consulting', 'animation-oneshop', 'post-bebos-khussa', 'project-taj-al-hayat-catalog', 'project-pioneer-catalog'];
  const ordered = opening.flatMap(id => { const item = items.find(art => art.id === id); return item ? [item] : []; });
  return [...ordered, ...items.filter(item => !opening.includes(item.id))];
}

export function workOpening(projects: Project[]) {
  const artwork = creativeArtwork(projects);
  return ['post-crunchies-eid', 'project-pro-consulting', 'project-bannucci-catalog', 'animation-wallinks-stickman', 'post-zar-mahal-pashmina', 'animation-oneshop', 'project-bannucci-llc'].flatMap(id => {
    const art = artwork.find(item => item.id === id);
    return art ? [{ ...art, href: art.href.startsWith('#') ? '/#animations' : art.href }] : [];
  });
}
