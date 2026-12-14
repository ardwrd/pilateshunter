import {readdirSync,readFileSync,existsSync} from "node:fs";
import {join,relative} from "node:path";
const root="out";const pages=[];
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory()){if(e.name!=="_next")walk(p)}else if(e.name==="index.html"||e.name==="404.html")pages.push(p)}}walk(root);
const broken=[];let links=0;
for(const page of pages){const content=readFileSync(page,"utf8");const pathname="/"+relative(root,page).replaceAll("\\","/").replace(/index\.html$/,"");for(const m of content.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)){const href=m[1].replaceAll("&amp;","&");if(!href.startsWith("/")||href.startsWith("//"))continue;const path=new URL(href,"https://ph.astakula.com").pathname;links++;const cleaned=path.replace(/^\//,"");if(!existsSync(join(root,cleaned))||path.endsWith("/")&&!existsSync(join(root,cleaned,"index.html")))broken.push({page:pathname,href});}}
console.log(JSON.stringify({exportedPages:pages.length,internalLinks:links,broken},null,2));
if(broken.length)process.exit(1);
