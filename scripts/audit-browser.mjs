import {chromium} from "playwright";
import fs from "node:fs";
const manifest=JSON.parse(fs.readFileSync("public/design-data/manifest.json","utf8"));
const browser=await chromium.launch({headless:true});
const report=[];
const root="http://127.0.0.1:4173";
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const page=await browser.newPage({viewport});
  for(const route of Object.keys(manifest)){
    const issues=[];
    const capture=e=>issues.push(e.message);
    page.on("pageerror",capture);
    try{
      const response=await page.goto(root+(route==="homepage"?"/":"/"+route+"/"),{waitUntil:"domcontentloaded",timeout:25000});
      if(!response?.ok())throw Error("HTTP "+response?.status());
      await page.locator(".design-stage").waitFor({timeout:12000});
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(350);
      const metrics=await page.evaluate(async()=>{
        const imgs=[...document.querySelectorAll(".design-stage img")];
        await Promise.all(imgs.map(i=>i.decode().catch(()=>{})));
        const broken=imgs.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute("src"));
        const controls=[...document.querySelectorAll(".design-stage a,.design-stage button,.design-stage input,.design-stage select,.design-stage textarea")];
        const links=controls.filter(e=>e.tagName==="A").map(e=>e.getAttribute("href"));
        const hitFailures=[];
        for(const e of controls){
          // Inactive accordion answers, offscreen slides and modal background are intentionally inert.
          if(e.disabled||e.closest('[inert]'))continue;
          const r=e.getBoundingClientRect();
          if(!r.width||!r.height)continue;
          e.scrollIntoView({block:"center",inline:"nearest"});
          const b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
          if(x<0||y<0||x>=innerWidth||y>=innerHeight)continue;
          const hit=document.elementFromPoint(x,y);
          if(!hit||!e.contains(hit))hitFailures.push({label:(e.getAttribute("aria-label")||e.textContent||e.getAttribute("placeholder")||"unlabelled").trim(),blockedBy:hit?.className?.baseVal??hit?.className??"none"});
        }
        return {images:imgs.length,broken,controls:controls.length,links,hitFailures,overflow:document.documentElement.scrollWidth>innerWidth+1};
      });
      const unknown=metrics.links.filter(h=>h&&h.startsWith("/")&&h!=="/"&&!manifest[h.split("?")[0].replace(/^\/+|\/+$/g,"")]);
      report.push({route,viewport:viewport.width,...metrics,unknown,issues});
    }catch(e){report.push({route,viewport:viewport.width,issues:[...issues,String(e)]});}
    finally{page.off("pageerror",capture);}
  }
  await page.close();
}
await browser.close();
fs.mkdirSync("qa-results",{recursive:true});
fs.writeFileSync("qa-results/browser-audit.json",JSON.stringify(report,null,2));
const totals={screens:report.length,imagesBroken:report.reduce((a,r)=>a+(r.broken?.length||0),0),blockedControls:report.reduce((a,r)=>a+(r.hitFailures?.length||0),0),unknownLinks:report.reduce((a,r)=>a+(r.unknown?.length||0),0),pageErrors:report.reduce((a,r)=>a+r.issues.length,0),overflowScreens:report.filter(r=>r.overflow).length};
console.log(JSON.stringify(totals,null,2));
for(const r of report.filter(x=>x.hitFailures?.length||x.issues.length)){console.log(JSON.stringify({route:r.route,viewport:r.viewport,issues:r.issues,blocked:r.hitFailures?.slice(0,5)}));}
fs.writeFileSync("qa-results/summary.json",JSON.stringify(totals,null,2));
if(totals.imagesBroken||totals.pageErrors||totals.unknownLinks||totals.blockedControls||totals.overflowScreens)process.exitCode=1;
