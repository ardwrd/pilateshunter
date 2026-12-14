import {test,expect} from "@playwright/test";
import {readdirSync,existsSync} from "node:fs";
import {join} from "node:path";
const representative=["/","/classes/","/classes/private/","/locations/","/locations/kelapa-gading/","/instructors/","/instructors/venven/","/our-background/","/our-approach/","/academy/","/certification/","/instructor-training/","/instructor-training/abc/","/student-directory/","/student-activities/","/workshops/","/workshops/all/","/workshops/scoliosis/","/past-events/","/past-events/scoliosis/","/workshops/scoliosis/register/","/workshops/scoliosis/payment/","/workshops/scoliosis/confirmation/","/schedule/","/class-schedule/","/articles/","/articles/getting-started-with-reformer-pilates/","/contact/","/faq/","/studio-policy/","/privacy-policy/","/terms-and-conditions/","/404.html"];
function exportedRoutes(dir="out",prefix=""):string[]{if(!existsSync(dir))return [];return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?e.name.startsWith("_")||["images","fonts","penawaran"].includes(e.name)?[]:exportedRoutes(join(dir,e.name),prefix+"/"+e.name):e.name==="index.html"?[prefix+"/"]:[])}
for(const width of [320,360,390,414,768,960])test("M10 route matrix "+width,async({browser})=>{
 test.setTimeout(180000);
 const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:"reduce"});
 try{const page=await context.newPage();const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 const routes=width===390?[...new Set([...representative,...exportedRoutes()])]:representative;
 for(const path of routes){const response=await page.goto(path);expect(response?.status(),path).toBe(200);await page.evaluate(()=>document.fonts.ready);await expect(page.locator("main").first(),path).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path).toBeTruthy();
 const broken=await page.locator("main img:visible,header img:visible,footer img:visible").evaluateAll(async els=>{await Promise.all(els.map(e=>(e as HTMLImageElement).decode().catch(()=>{})));return els.filter(e=>!(e as HTMLImageElement).naturalWidth).map(e=>(e as HTMLImageElement).currentSrc)});expect(broken,path).toEqual([]);
 if(width===390&&representative.includes(path))await page.screenshot({path:"test-results/m10-final"+path.replaceAll("/","-")+".png",fullPage:true,animations:"disabled"});
 }
 expect(errors).toEqual([]);
 }finally{await context.close()}
});
test("M10 source directory photo selection and desktop isolation",async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});try{const p=await context.newPage();
 for(const [route,selector,id] of [["/classes/",".class-photo img","3b4d7d3b669f9a466f17"],["/locations/",".studio-card img","59557ca66334f12e6891"],["/instructors/",".portrait img","6ce18337cb39fc7b398a"],["/classes/private/",".m03-lead-gallery img","3b4d7d3b669f9a466f17"],["/locations/kelapa-gading/",".studio-gallery img","59557ca66334f12e6891"],["/instructors/venven/",".instructor-hero img","6ce18337cb39fc7b398a"]]){await p.goto(route);const img=p.locator(selector).first();expect(await img.evaluate(async e=>{const x=e as HTMLImageElement;await x.decode();return x.currentSrc})).toContain(id)}
 await p.setViewportSize({width:1440,height:900});await p.goto("/instructors/venven/");await expect(p.locator(".instructor-hero img")).toHaveCSS("height","534px");expect(await p.locator(".instructor-hero img").evaluate(e=>(e as HTMLImageElement).currentSrc)).toContain("6b9a2ff490ab144f513c");
 }finally{await context.close()}
});
test("M10 mobile motion stable, sheet reduced motion and no hidden content on focus",async({browser})=>{
 const c=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:"no-preference"});try{const p=await c.newPage();await p.goto("/");await p.evaluate(()=>document.fonts.ready);const card=p.locator(".class-grid>.class-card").first();await expect(card).toHaveAttribute("data-ph-reveal","pending");const before=await card.evaluate(e=>({w:(e as HTMLElement).offsetWidth,h:(e as HTMLElement).offsetHeight}));await card.scrollIntoViewIfNeeded();await expect(card).toHaveAttribute("data-ph-reveal","settled",{timeout:5000});expect(await card.evaluate(e=>({w:(e as HTMLElement).offsetWidth,h:(e as HTMLElement).offsetHeight}))).toEqual(before);await p.goto("/workshops/all/");await p.getByRole("button",{name:"Filters",exact:true}).tap();const d=p.getByRole("dialog",{name:"Filter workshops"});await expect(d).toHaveCSS("animation-duration","0.26s");await expect(p.locator("html")).toHaveCSS("overflow-y","hidden");await p.emulateMedia({reducedMotion:"reduce"});await expect(d).toHaveCSS("animation-name","none");await d.getByRole("button",{name:"Close filters"}).tap();await expect(d).not.toBeVisible();await expect(p.locator("html")).not.toHaveCSS("overflow-y","hidden");
 }finally{await c.close()}
});
