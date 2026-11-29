import type {Metadata} from 'next';
import Receipt from '@/components/receipt';
import {Eyebrow} from '@/components/shared';
export const metadata:Metadata={title:'Project Enquiry',robots:{index:false,follow:false}};
export default function ThankYou(){return <section className="container utility-page"><Eyebrow>RevBoost / Let’s connect</Eyebrow><Receipt/></section>}
