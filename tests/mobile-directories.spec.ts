import {test,expect} from "@playwright/test";
for(const width of [320,390,414])test("M03 mobile directory layouts and detail navigation "+width,async({browser})=>{
 const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:"reduce"});
 try{const page=await context.newPage();
 const noOverflow=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.goto("/classes/");await page.evaluate(()=>document.fonts.ready);
 await expect(page.locator(".class-card")).toHaveCount(5);await expect(page.locator(".class-photo").first()).toHaveCSS("height","185px");
 await page.getByRole("combobox",{name:"Class type",exact:true}).selectOption("Group Classes");await expect(page.locator(".class-card")).toHaveCount(1);await noOverflow();
 await page.goto("/classes/private/");await expect(page.locator(".m03-lead-gallery img").first()).toHaveCSS("height","230px");await expect(page.locator(".m03-class-schedule")).toBeVisible();await noOverflow();
 await page.goto("/locations/");await expect(page.locator(".studio-card")).toHaveCount(5);await page.getByRole("combobox",{name:"Filter studio region"}).selectOption("Tangerang");await expect(page.locator(".studio-card")).toHaveCount(1);await noOverflow();
 await page.goto("/locations/kelapa-gading/");await expect(page.locator(".studio-gallery .directory-photo").first()).toHaveCSS("height","232px");await expect(page.locator(".m03-studio-book")).toBeVisible();await noOverflow();
 await page.goto("/instructors/");await expect(page.locator(".instructor-card")).toHaveCount(6);const boxes=await page.locator(".instructor-card").evaluateAll(els=>els.slice(0,2).map(e=>({x:e.getBoundingClientRect().x,y:e.getBoundingClientRect().y})));expect(boxes[0].y).toBeCloseTo(boxes[1].y,0);expect(boxes[1].x).toBeGreaterThan(boxes[0].x);for(const n of [2,3,1]){await page.getByRole("button",{name:String(n),exact:true}).tap();await expect(page.locator(".instructor-card").first()).toContainText(n===2?"Olivi":n===3?"Dee":"Venven");await noOverflow()}
 await page.goto("/instructors/venven/");await expect(page.locator(".instructor-hero>img")).toHaveCSS("border-radius","12px");await noOverflow();
 for(const route of ["/classes/","/classes/private/","/locations/","/locations/kelapa-gading/","/instructors/","/instructors/venven/"]){await page.goto(route);await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:"test-results/m03-"+width+route.replaceAll("/","-")+".png",fullPage:true})}
 }finally{await context.close()}
});
