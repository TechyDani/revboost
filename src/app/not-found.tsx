import Link from '@/components/link';
import {Eyebrow} from '@/components/shared';
export default function NotFound(){return <section className="container utility-page"><Eyebrow>Page not found</Eyebrow><h1>We couldn’t find<br/>that page<span className="blue">.</span></h1><p className="lead">It may have moved. Try the services page or return home.</p><div className="actions"><Link className="button" href="/services">Explore services</Link><Link className="text-link" href="/">Back to home<span className="link-line"/></Link></div></section>}
