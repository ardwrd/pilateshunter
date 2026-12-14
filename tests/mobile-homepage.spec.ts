import {test,expect} from "@playwright/test";
for(const width of [320,390,414])test("M02 native mobile homepage and hero "+width,async({browser})=>{
 const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:"reduce"});
 try{const page=await context.newPage();await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const hero=page.locator(".hero");await expect(hero).toHaveCSS("height","610px");
 const ids=["8eb5630da6e1cf3abf83","f42d4ae87a16c188cedb","ce98b497450bd9313621"];
 for(let i=0;i<3;i++){
  await hero.getByRole("button",{name:"Slide "+(i+1),exact:true}).tap();
  const slide=hero.locator(".hero-slide.is-active"),img=slide.locator(".hero-image");
  await expect(img).toHaveCSS("height","228px");
  await expect(img).toHaveCSS("width",(width-40)+"px");
  await expect(img).toHaveCSS("border-radius","12px");
  expect(await img.evaluate(async e=>{const x=e as HTMLImageElement;await x.decode();return x.currentSrc})).toContain(ids[i]);
  const [a,b]=await Promise.all([slide.locator(".actions").boundingBox(),img.boundingBox()]);
  expect(a!.y+a!.height).toBeLessThanOrEqual(b!.y);
  await expect(slide.locator(".action").first()).toHaveCSS("height","48px");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  await hero.screenshot({path:"test-results/m02-hero-"+width+"-"+(i+1)+".png"});
 }
 const cards=page.locator(".ph-home .class-grid>.class-card");
 await expect(cards).toHaveCount(3);await expect(cards.first().locator(".class-photo")).toHaveCSS("height","185px");
 await expect(cards.first().locator(".see-more")).toHaveCSS("height","48px");
 await expect(page.locator(".ph-home .testimonial-photo")).toHaveCSS("height","225px");
 await expect(page.locator(".booking-banner")).toHaveCSS("background-color","rgb(141, 24, 37)");
 await expect(page.locator(".booking-image")).not.toBeVisible();
 await expect(page.locator(".ph-home .posts .post-image")).toHaveCount(4);
 await expect(page.locator(".ph-home .posts .post-image").first()).toHaveCSS("height","175px");
 await expect(page.locator(".home-posts-more a")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:"test-results/m02-home-"+width+".png",fullPage:true});
 }finally{await context.close()}
});
