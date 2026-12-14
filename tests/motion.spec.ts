import {test,expect} from "@playwright/test";
test.describe("Soft Staggered Reveal V1.0",()=>{
test.use({reducedMotion:"no-preference",viewport:{width:1440,height:900}});
test("home scroll reveals sibling cards once, geometry stays fixed",async({page})=>{
 await page.goto("/");const cards=page.locator(".class-grid>.class-card");const first=cards.first();
 await expect(first).toHaveAttribute("data-ph-reveal","pending");await expect(first).toHaveCSS("opacity","0");
 const original=await first.evaluate(el=>({width:el.offsetWidth,height:el.offsetHeight,top:el.getBoundingClientRect().top+scrollY}));
 await first.scrollIntoViewIfNeeded();await expect(first).toHaveAttribute("data-ph-reveal",/revealed|settled/);
 // Stagger is based on visible siblings; inspect duration and easing while animation runs.
 const observed=await cards.evaluateAll(els=>els.map(e=>({state:e.getAttribute("data-ph-reveal"),delay:(e as HTMLElement).style.getPropertyValue("--ph-reveal-delay"),duration:getComputedStyle(e).animationDuration})));
 expect(observed.some(v=>v.state==="revealed"||v.state==="settled")).toBeTruthy();
 await expect(first).toHaveAttribute("data-ph-reveal","settled",{timeout:4000});await expect(first).toHaveCSS("opacity","1");
 const after=await first.evaluate(el=>({width:el.offsetWidth,height:el.offsetHeight,top:el.getBoundingClientRect().top+scrollY}));expect(after).toEqual(original);
 await page.evaluate(()=>scrollTo(0,0));await first.scrollIntoViewIfNeeded();await expect(first).toHaveAttribute("data-ph-reveal","settled");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test("motion registered globally, route navigation, keyboard focus and dynamic pagination",async({page})=>{
 await page.goto("/");await expect(page.locator(".footer-grid>div").first()).toHaveAttribute("data-ph-reveal","pending");
 await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Instructors",exact:true}).click();
 await expect(page).toHaveURL(/\/instructors\/$/);
 const cards=page.locator(".instructor-card");await expect(cards).toHaveCount(6);await expect(cards.first()).toHaveAttribute("data-ph-reveal",/pending|revealed|settled/);
 await cards.first().locator("a").first().focus();await expect(cards.first()).toHaveAttribute("data-ph-reveal","settled");
 await page.locator(".directory-pagination").getByRole("button",{name:"2",exact:true}).click();
 await expect(cards.first()).toContainText("Olivi");await expect(cards.first()).toHaveAttribute("data-ph-reveal",/pending|revealed|settled/);
 await page.emulateMedia({reducedMotion:"reduce"});await expect(cards.first()).toHaveCSS("opacity","1");
});
test("critical forms, overlays and calendar controls do not inherit reveal",async({page})=>{
 await page.goto("/workshops/scoliosis/register/");await expect(page.getByLabel("Full name *",{exact:true})).toBeVisible();
 expect(await page.locator("form [data-ph-reveal]").count()).toBe(0);
 await page.getByRole("button",{name:"Continue to Payment",exact:true}).click();await expect(page.locator("#bk-name-error")).toBeVisible();
 await page.goto("/workshops/scoliosis/payment/");await page.getByRole("button",{name:"Change method"}).click();const d=page.getByRole("dialog");await expect(d).toBeVisible();expect(await d.locator("[data-ph-reveal]").count()).toBe(0);await page.keyboard.press("Escape");
 await page.goto("/schedule/");expect(await page.locator(".cal-board [data-ph-reveal],.cal-side [data-ph-reveal]").count()).toBe(0);await page.getByRole("button",{name:"Week",exact:true}).click();await expect(page.locator(".cal-week-grid")).toBeVisible();
});
for(const width of [390,1440])test("all representative content templates receive motion "+width,async({page})=>{await page.setViewportSize({width,height:900});for(const path of ["/","/classes/","/locations/","/instructors/","/instructors/venven/","/our-background/","/our-approach/","/academy/","/certification/","/instructor-training/","/student-directory/","/student-activities/","/workshops/","/workshops/all/","/workshops/scoliosis/","/past-events/","/past-events/scoliosis/","/articles/","/contact/","/faq/","/studio-policy/","/terms-and-conditions/","/privacy-policy/","/class-schedule/","/schedule/","/workshops/scoliosis/register/","/workshops/scoliosis/payment/","/workshops/scoliosis/confirmation/"]){await page.goto(path);await expect(page.locator("main [data-ph-reveal]").first(),path).toHaveAttribute("data-ph-reveal",/pending|revealed|settled/);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBeTruthy()}});
});
test("reduced motion keeps static visual audit and content visible",async({page})=>{await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");expect(await page.locator("[data-ph-reveal]").count()).toBe(0);await expect(page.locator(".class-grid>.class-card").first()).toHaveCSS("opacity","1")});
