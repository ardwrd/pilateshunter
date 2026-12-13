import {test,expect} from "@playwright/test";
test("desktop native homepage and geometry",async({page})=>{await page.goto("/");await page.evaluate(()=>document.fonts.ready);await expect(page.getByRole("heading",{name:"Find Your Flow with Pilates Hunter."})).toBeVisible();await expect(page.locator(".site-header")).toHaveCSS("height","88px");await expect(page.locator(".hero")).toHaveCSS("height","632px");await expect(page.locator(".class-card")).toHaveCount(3);const broken=await page.locator("img").evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>(i as HTMLImageElement).decode().catch(()=>{})));return imgs.filter(i=>!(i as HTMLImageElement).naturalWidth).length});expect(broken).toBe(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();const q=await page.locator(".testimonial-copy").boundingBox(),img=await page.locator(".testimonial-photo").boundingBox();expect(q&&img&&q.x+q.width<=img.x).toBeTruthy();await page.screenshot({path:"test-results/homepage-1440.png",fullPage:true})});
test("dropdown label and chevron, pointer movement, scroll and direct schedule",async({page})=>{await page.goto("/");const classes=page.getByRole("button",{name:"Classes",exact:true});await classes.hover();const all=page.getByRole("link",{name:"All Classes",exact:true});await expect(all).toBeVisible();await all.hover();await expect(all).toBeVisible();await page.evaluate(()=>scrollTo(0,300));await expect(all).not.toBeVisible();await page.evaluate(()=>scrollTo(0,0));await classes.locator("svg").click();await expect(all).toBeVisible();await page.keyboard.press("Escape");await expect(all).not.toBeVisible();await expect(page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Schedule",exact:true})).toHaveAttribute("href","/schedule/")});
test("carousel all three slides without header shift",async({page})=>{await page.goto("/");const before=await page.locator(".site-header").boundingBox();await page.getByRole("button",{name:"Next hero"}).click();await expect(page.locator(".hero-slide.is-active")).toContainText("Move with Purpose.");await page.getByRole("button",{name:"Next hero"}).click();await expect(page.locator(".hero-slide.is-active")).toContainText("Find Your Space.");await page.getByRole("button",{name:"Previous hero"}).click();await expect(page.locator(".hero-slide.is-active")).toContainText("Move with Purpose.");expect(await page.locator(".site-header").boundingBox()).toEqual(before)});
test("underline is offset from text and hero remains stable after refresh",async({page})=>{await page.goto("/");await page.evaluate(()=>document.fonts.ready);const a=page.locator(".nav-link").first();await a.hover();expect(await a.locator("span").evaluate(e=>getComputedStyle(e,"::after").bottom)).toBe("-10px");const before=await page.locator(".hero").boundingBox();await page.reload();await page.evaluate(()=>document.fonts.ready);expect(await page.locator(".hero").boundingBox()).toEqual(before)});

test("active navigation has one persistent underline, hover resets on other links",async({page})=>{
 await page.goto("/");const home=page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Home",exact:true});
 const schedule=page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Schedule",exact:true});
 await expect(home).toHaveAttribute("aria-current","page");
 const line=async (el:typeof home)=>el.locator("span").evaluate(e=>({transform:getComputedStyle(e,"::after").transform,height:getComputedStyle(e,"::after").height,bottom:getComputedStyle(e,"::after").bottom}));
 expect((await line(home)).transform).toBe("matrix(1, 0, 0, 1, 0, 0)");
 expect((await line(home)).height).toBe("2px");
 expect((await line(schedule)).transform).toBe("matrix(0, 0, 0, 1, 0, 0)");
 await schedule.hover();expect((await line(schedule)).transform).toBe("matrix(1, 0, 0, 1, 0, 0)");
 await page.mouse.move(5,400);expect((await line(schedule)).transform).toBe("matrix(0, 0, 0, 1, 0, 0)");
 expect((await line(home)).transform).toBe("matrix(1, 0, 0, 1, 0, 0)");
});
for(const width of [1440,1366,1280,1024])test("no layout collisions at "+width+"px",async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto("/");await page.evaluate(()=>document.fonts.ready);
 const problems=await page.evaluate(()=>{
  const issues:string[]=[];const rect=(e:Element)=>e.getBoundingClientRect();
  function separate(selector:string){const nodes=[...document.querySelectorAll(selector)].filter(e=>rect(e).width>0);for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=rect(nodes[i]),b=rect(nodes[j]);if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)issues.push(selector+": "+nodes[i].textContent?.slice(0,25)+" / "+nodes[j].textContent?.slice(0,25));}}
  for(const selector of [".header-inner>.brand,.header-inner>.main-nav,.header-inner>.header-book",".main-nav>.nav-item>.nav-link",".why .three-grid>article",".class-grid>.class-card",".testimonial-copy,.testimonial-photo",".featured-post,.post-list",".post-list article>.post-image,.post-list article>div",".footer-grid>div"])separate(selector);
  for(const card of document.querySelectorAll(".class-card")){const photo=card.querySelector(".class-photo")!;for(const tag of card.querySelectorAll(".photo-tags>span"))if(rect(tag).right>rect(photo).right+1)issues.push("tag outside image");}
  for(const e of document.querySelectorAll(".main-nav .nav-link,.action,.title-link,.class-card p,.why article p,.testimonial blockquote,.post-list h3,.post-list p,.footer-grid a")){if(rect(e).width>0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=="inline")issues.push("text overflow: "+e.textContent?.slice(0,50));}
  if(document.documentElement.scrollWidth>innerWidth)issues.push("document overflow");
  return issues;
 });
 expect(problems).toEqual([]);
 await page.screenshot({path:"test-results/homepage-"+width+"-audit.png",fullPage:true});
});

for(const width of [1440,1366,1280,1024])test("class badge content has safe interior spacing at "+width+"px",async({page})=>{await page.setViewportSize({width,height:900});await page.goto("/");await page.evaluate(()=>document.fonts.ready);const failures=await page.locator(".photo-tags>span").evaluateAll(badges=>badges.flatMap(b=>{const r=b.getBoundingClientRect(),i=b.querySelector("svg")!.getBoundingClientRect(),t=b.querySelector(".photo-tag-label")!.getBoundingClientRect(),p=b.closest(".class-photo")!.getBoundingClientRect();return i.left-r.left<7.5||r.right-t.right<7.5||t.left-i.right<4.5||Math.abs((i.top+i.bottom-t.top-t.bottom)/2)>1.5||r.right>p.right||r.left<p.left?[b.textContent]:[]}));expect(failures).toEqual([])});
