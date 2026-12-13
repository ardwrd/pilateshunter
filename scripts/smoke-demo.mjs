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
 await desktop.getByRole("link",{name:"Schedule",exact:true}).first().click({timeout:5000});
 await desktop.waitForURL("**/unified-schedule-day-view/");
 await desktop.getByRole("link",{name:"Month",exact:true}).first().click({timeout:5000});
 await desktop.waitForURL(u=>u.pathname==="/unified-schedule-month-view/");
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
await check("workshop quantity and booking total survive payment navigation",async()=>{
 await nav(desktop,"/workshop-registration/");
 await desktop.evaluate(()=>sessionStorage.removeItem("ph-demo-booking"));
 await nav(desktop,"/workshop-registration/");
 await desktop.getByRole("textbox",{name:"e.g. Nadia Putri",exact:true}).fill("Demo Participant");
 await desktop.getByRole("textbox",{name:"e.g. nadia@example.com",exact:true}).fill("demo@example.com");
 await desktop.getByRole("textbox",{name:"+62 812 3456 7890",exact:true}).fill("+6281234567890");
 await desktop.getByRole("button",{name:"+",exact:true}).first().click({timeout:5000});
 await desktop.getByRole("checkbox",{name:/I agree to the Terms/}).check({timeout:5000});
 await desktop.getByRole("button",{name:"Continue to Payment",exact:true}).click({timeout:5000});
 await desktop.waitForURL("**/workshop-payment-qris/",{timeout:5000});
 await desktop.getByText("IDR 3,700,000",{exact:true}).first().waitFor({timeout:5000});
 await desktop.getByText("Demo Participant",{exact:true}).first().waitFor({timeout:5000});
 await desktop.getByRole("button",{name:"Check payment status",exact:true}).click({timeout:5000});
 await desktop.getByRole("button",{name:"Simulate success",exact:true}).click({timeout:5000});
 await desktop.waitForURL("**/registration-confirmation/",{timeout:5000});
 await desktop.getByText("Demo Participant",{exact:true}).first().waitFor({timeout:5000});
 await desktop.evaluate(()=>sessionStorage.removeItem("ph-demo-booking"));
});
await check("contact enquiry required fields and confirmation",async()=>{
 await nav(desktop,"/contact-us/");
 await desktop.getByRole("textbox",{name:"e.g. Nadia",exact:true}).fill("Demo");
 await desktop.getByRole("textbox",{name:"e.g. Wijaya",exact:true}).fill("Visitor");
 await desktop.getByRole("textbox",{name:"you@example.com",exact:true}).fill("demo@example.com");
 await desktop.getByRole("combobox",{name:"Select an enquiry type",exact:true}).selectOption("Studio enquiries");
 await desktop.getByRole("textbox",{name:"Message",exact:true}).fill("I would like to learn about a trial class.");
 await desktop.getByRole("checkbox",{name:/I agree to the Privacy Policy/}).check({timeout:5000});
 await desktop.getByRole("button",{name:"Send Message",exact:true}).click({timeout:5000});
 await desktop.waitForURL("**/contact-success/",{timeout:5000});
});

await check("desktop dropdown closes when page scrolls",async()=>{
 await nav(desktop);
 await desktop.getByRole("button",{name:"Classes",exact:true}).first().click({timeout:5000});
 await desktop.locator(".approved-dropdown").waitFor();
 await desktop.evaluate(()=>window.scrollTo(0,400));
 await desktop.locator(".approved-dropdown").waitFor({state:"detached",timeout:5000});
});
await check("mobile Schedule is direct link",async()=>{
 await nav(mobile);
 await mobile.getByRole("button",{name:"Open navigation"}).click({timeout:5000});
 await mobile.locator(".approved-drawer").getByRole("link",{name:"Schedule",exact:true}).click({timeout:5000});
 await mobile.waitForURL(u=>u.pathname==="/unified-schedule-day-view/");
});
await check("refresh uses stable measured layout on desktop and mobile",async()=>{
 for(const p of [desktop,mobile]){
  await nav(p);
  await p.reload();
  await p.locator('.design-host[data-layout-ready="true"]').waitFor();
  const before=await p.locator(".design-frame").boundingBox();
  await p.waitForTimeout(400);
  const after=await p.locator(".design-frame").boundingBox();
  if(!before||!after||Math.abs(before.width-after.width)>1||Math.abs(before.height-after.height)>1||Math.abs(before.x-after.x)>1)throw Error("Layout changed after refresh");
  const animation=await p.locator(".design-frame").evaluate(e=>getComputedStyle(e).animationName);
  if(animation!=="none")throw Error("Full-page animation still enabled");
 }
});

await check("hero crossfade keeps header and document geometry stable",async()=>{
 await nav(desktop);
 const region=desktop.locator(".ph-hero-region");
 const before=await region.boundingBox();
 await desktop.getByRole("button",{name:"Next hero"}).click({timeout:7000});
 await desktop.locator(".ph-hero-slide.is-active").getByText("Move with Purpose.",{exact:true}).waitFor();
 await desktop.waitForTimeout(600);
 const after=await region.boundingBox();
 if(!before||!after||before.width!==after.width||before.height!==after.height||before.y!==after.y)throw Error("Hero geometry changed");
 await desktop.locator(".ph-hero-slide.is-active").getByRole("link",{name:"Explore Academy",exact:true}).click();
 await desktop.waitForURL(u=>u.pathname==="/academy-landing-page/");
});

await check("FAQ accordion expands in place and category filters work",async()=>{
 await nav(desktop,"/faq/");
 const question=desktop.getByRole("button",{name:"How do I book a Pilates class?",exact:true});
 await question.click();
 if(await question.getAttribute("aria-expanded")!=="true")throw Error("FAQ did not expand");
 await desktop.locator("#faq-answer-2").getByText(/Explore the available classes/).waitFor();
 if(new URL(desktop.url()).pathname!=="/faq/")throw Error("FAQ unexpectedly navigated");
 await desktop.getByRole("button",{name:"Booking & payments",exact:true}).click();
 if(await desktop.locator(".ph-faq-item").count()!==3)throw Error("FAQ category did not filter");
 await question.click();
 if(await question.getAttribute("aria-expanded")!=="false")throw Error("FAQ did not collapse");
});
await check("desktop dropdown supports hover, chevron and pointer travel",async()=>{
 await nav(desktop);
 const trigger=desktop.getByRole("button",{name:"Classes",exact:true}).first();
 await trigger.hover();
 const panel=desktop.locator(".approved-dropdown");
 await panel.waitFor({timeout:5000});
 await panel.getByRole("link",{name:"All Classes",exact:true}).hover();
 await desktop.waitForTimeout(250);
 if(!await panel.isVisible())throw Error("Dropdown closed during pointer travel");
 await desktop.mouse.move(10,400);
 await panel.waitFor({state:"detached",timeout:5000});
 await trigger.locator(".ph-header-arrow-target").click({timeout:5000});
 await panel.waitFor({timeout:5000});
 await panel.getByRole("link",{name:"All Classes",exact:true}).click();
 await desktop.waitForURL(u=>u.pathname==="/class-list/");
});
await check("FAQ answer link is clickable after expansion",async()=>{
 await nav(desktop,"/faq/");
 await desktop.getByRole("button",{name:"What should I bring to a class?",exact:true}).click();
 const link=desktop.locator("#faq-answer-1").getByRole("link",{name:"Studio Policy →",exact:true});
 await link.click({timeout:5000});
 await desktop.waitForURL(u=>u.pathname==="/studio-policy/");
});
await browser.close();
if(failures.length){console.error(failures.join("\n"));process.exitCode=1;}
