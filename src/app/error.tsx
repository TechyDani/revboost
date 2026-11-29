'use client';
import Link from '@/components/link';
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <section className="container utility-page"><p className="eyebrow">A small interruption</p><h1>Something went wrong<span className="blue">.</span></h1><p className="lead">Please try loading this page again.</p><div className="actions"><button className="button" onClick={()=>reset()}>Try again</button><Link href="/" className="text-link">Return home</Link></div></section>}
