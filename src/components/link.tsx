import type {AnchorHTMLAttributes,ReactNode} from 'react';
// Native navigation keeps the same source compatible with Next.js SSR and static review hosting.
export default function Link({href,children,...props}:AnchorHTMLAttributes<HTMLAnchorElement>&{href:string;children:ReactNode}){return <a href={href} {...props}>{children}</a>}
