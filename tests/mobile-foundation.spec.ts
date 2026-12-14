import {test,expect} from "@playwright/test";
for(const width of [320,390,768])test("M01 mobile header and footer geometry "+width,async({browser})=>{
 const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:"reduce"});
 try{const page=await context.newPage();await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const header=page.locator(".site-header"),brand=header.locator(".brand img"),book=header.locator(".header-book"),toggle=header.getByRole("button",{name:"Open menu"});
 await expect(header).toHaveCSS("height","72px");await expect(brand).toHaveCSS("width",width===320?"96px":"112px");await expect(brand).toHaveCSS("height","47px");await expect(book).toBeVisible();await expect(book).toHaveCSS("height","44px");await expect(toggle).toHaveCSS("width","44px");
 const bounds=await Promise.all([brand.boundingBox(),book.boundingBox(),toggle.boundingBox()]);expect(bounds[0]!.x+bounds[0]!.width).toBeLessThanOrEqual(bounds[1]!.x);expect(bounds[1]!.x+bounds[1]!.width).toBeLessThanOrEqual(bounds[2]!.x);
 if(width===390){expect(bounds[0]!.x).toBeCloseTo(20,0);expect(bounds[1]!.x).toBeCloseTo(202,0);expect(bounds[2]!.x).toBeCloseTo(326,0)}
 await toggle.tap();const nav=header.getByRole("navigation",{name:"Main navigation"});await expect(nav).toBeVisible();await expect(nav.getByRole("link",{name:"Workshops & Events",exact:true})).toBeVisible();await expect(nav.getByRole("link",{name:"Schedule",exact:true})).toBeVisible();await nav.getByRole("button",{name:"About Us",exact:true}).tap();await expect(nav.getByRole("link",{name:"Our Background",exact:true})).toBeVisible();await page.screenshot({path:"test-results/m01-menu-"+width+".png"});await header.getByRole("button",{name:"Close menu"}).tap();await expect(nav).not.toBeVisible();
 const footer=page.locator(".footer");await expect(footer.locator(".footer-brand img")).toHaveCSS("width","132px");await expect(footer.locator(".footer-grid h2").first()).toHaveCSS("font-size","15px");await expect(footer.locator(".footer-grid>div:not(.footer-brand) a").first()).toHaveCSS("font-size","13px");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();await footer.screenshot({path:"test-results/m01-footer-"+width+".png"});
 }finally{await context.close()}
});
