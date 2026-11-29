import {mkdir,rm,cp,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
// Publish a static design review alongside the complete Next.js server application.
// Native anchors guarantee document navigation on both hosting targets.
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});await mkdir('dist/_next',{recursive:true});await cp('.next/static','dist/_next/static',{recursive:true});
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,e.name);if(e.isDirectory())await walk(file);else if(e.name.endsWith('.html')){const rel=path.relative('.next/server/app',file);let route=rel.replace(/\.html$/,'');if(route==='_not-found')route='404';if(route==='_global-error')continue;const dest=route==='index'?'dist/index.html':route==='404'?'dist/404.html':path.join('dist',route,'index.html');await mkdir(path.dirname(dest),{recursive:true});await cp(file,dest);}}}
await walk('.next/server/app');
for(const file of ['robots.txt','sitemap.xml','icon.svg']){try{await cp(path.join('.next/server/app',file+'.body'),path.join('dist',file));}catch{}}
await writeFile('dist/.nojekyll','');
console.log('Static review output prepared in dist/. Full form API remains in the Next.js server build.');
