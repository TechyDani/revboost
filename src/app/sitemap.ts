import type {MetadataRoute} from 'next';
import {services} from '@/content/services';
import {projects} from '@/content/work';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||'https://revboost-growth-studio.digiaura-8693.chatgpt.site';return ['','/services','/work','/about','/contact','/privacy',...services.map(s=>`/services/${s.slug}`),...projects.filter(p=>p.approval==='approved').map(p=>`/work/${p.slug}`)].map(p=>({url:base+p,lastModified:new Date('2026-11-29'),changeFrequency:'monthly',priority:p===''?1:.7}));}
