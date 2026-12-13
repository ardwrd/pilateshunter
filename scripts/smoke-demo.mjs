import { chromium } from "playwright";
const browser=await chromium.launch({headless:true});
const base="http://127.0.0.1:4173";
const failures=[];
const check=async(name,fn)=>{try{await fn();console.log("PASS "+name);}catch(e){failures.push(name+": "+e.message);console.error("FAIL "+name+": "+e.message);}};
const nav=async(page,route="/")=>{await page.goto(base+route);await page.locator(".design-stage").waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(350);};
const desktop=await browser.newPage({viewport:{width:1440,height:900}});
await check("desktop homepage menu opens and routes to Classes",async()=>{
 await nav(desktop);
 await desktop.getByRole("button",{name:"Classes",exact:true}).first().click({timeout:5000});
 await desktop.locator(".approved-dropdown").waitFor({timeout:5000});
 await desktop.locator(".approved-dropdown").getByRole("link",{name:"All Classes",exact:true}).click({timeout:5000});
 await desktop.waitForURL("**/class-list/");
});
await check("homepage clipped CTA is clickable",async()=>{
 await nav(desktop);
 await desktop.getByRole("link",{name:"See All Classes",exact:true}).first().click({timeout:5000});
 await desktop.waitForURL("**/class-list/");
});
await check("desktop schedule menu reaches calendar",async()=>{
 await nav(desktop);
 await desktop.getByRole("button",{name:"Schedule",exact:true}).first().click({timeout:5000});
 await desktop.locator(".approved-dropdown").getByRole("link",{name:"All Activities",exact:true}).click({timeout:5000});
 await desktop.waitForURL("**/unified-schedule-day-view/");
 await desktop.getByRole("link",{name:"Month",exact:true}).first().click({timeout:5000});
 await desktop.waitForURL("**/unified-schedule-month-view/");
});
await check("desktop hero next and previous",async()=>{
 await nav(desktop);
 await desktop.getByRole("button",{name:"Next hero"}).click({timeout:5000});
 await desktop.locator(".hero-replacement").waitFor({timeout:5000});
 await desktop.getByRole("button",{name:"Previous hero"}).click({timeout:5000});
 await desktop.locator(".hero-replacement").waitFor({state:"detached",timeout:5000});
});
const mobile=await browser.newPage({viewport:{width:390,height:844}});
await check("mobile drawer opens, expands, navigates",async()=>{
 await nav(mobile);
 await mobile.getByRole("button",{name:"Open navigation"}).click({timeout:5000});
 await mobile.locator(".approved-drawer").waitFor();
 await mobile.locator(".approved-drawer").getByRole("button",{name:"Academy",exact:true}).click({timeout:5000});
 await mobile.locator(".approved-drawer").getByRole("link",{name:"Workshops & Events",exact:true}).click({timeout:5000});
 await mobile.waitForURL("**/workshop-event-landing-page/");
});
await check("mobile drawer close",async()=>{
 await nav(mobile);
 await mobile.getByRole("button",{name:"Open navigation"}).click({timeout:5000});
 await mobile.getByRole("button",{name:"Close navigation"}).click({timeout:5000});
 await mobile.locator(".approved-drawer").waitFor({state:"detached",timeout:5000});
});
await browser.close();
if(failures.length){console.error(failures.join("\n"));process.exitCode=1;}
