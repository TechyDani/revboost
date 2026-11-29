import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',disallow:'/'},sitemap:`${process.env.NEXT_PUBLIC_SITE_URL||'https://revboost-growth-studio.digiaura-8693.chatgpt.site'}/sitemap.xml`};}
