import type {Metadata} from 'next';
import localFont from 'next/font/local';
import Header from '@/components/header';
import {Footer} from '@/components/shared';
import Motion from '@/components/motion';
import './globals.css';
const inter=localFont({src:'../../public/media/inter.woff2',variable:'--font-inter',weight:'100 900',display:'swap'});
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||'https://revboost-growth-studio.digiaura-8693.chatgpt.site';
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'RevBoost | Marketing Agency in Pakistan',template:'%s | RevBoost'},description:'RevBoost connects marketing, design and development for businesses in Pakistan and around the world.',openGraph:{type:'website',siteName:'RevBoost',locale:'en_PK',images:[{url:'/media/og-card.png',width:1200,height:630,alt:'RevBoost — marketing, brand and technology, connected.'}]},twitter:{card:'summary_large_image'},robots:{index:false,follow:true},icons:{icon:'/icon.svg'}};
// ColorZilla can add cz-shortcut-listen to body before hydration. Suppress only
// this element's attribute warning; hydration checks still apply to its children.
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={inter.variable}><body id="top" suppressHydrationWarning><Header/><main id="main-content">{children}</main><Footer/><Motion/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'RevBoost',url:siteUrl,description:'Marketing, branding and digital development agency based in Islamabad, Pakistan.',email:'info@revboost.com',address:{'@type':'PostalAddress',addressLocality:'Islamabad',addressCountry:'PK'}})}}/></body></html>}
