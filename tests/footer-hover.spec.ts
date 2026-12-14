import {test,expect} from "@playwright/test";

test.describe("Stable footer hover",()=>{
 test.use({reducedMotion:"no-preference"});
 for(const width of [1440,1366])test("footer fade and stable link geometry at "+width,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto("/");
  await page.evaluate(()=>document.fonts.ready);
  const columns=page.locator(".footer-grid>div");
  const links=page.locator(".footer-grid>div:not(.footer-brand) a");
  await expect(columns.first()).toHaveAttribute("data-ph-reveal","pending");
  await page.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"}));
  await expect(columns.first()).toHaveAttribute("data-ph-reveal",/revealed|settled/);
  expect(await columns.evaluateAll(els=>els.every(el=>getComputedStyle(el).transform==="none"))).toBeTruthy();
  await expect(columns.last()).toHaveAttribute("data-ph-reveal","settled",{timeout:4000});
  await expect(page.locator(".footer-bottom")).toHaveAttribute("data-ph-reveal","settled",{timeout:4000});
  const geometry=()=>links.evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();const s=el.querySelector("span")!.getBoundingClientRect();return [r.x,r.y,r.width,r.height,s.x,s.y,s.width,s.height]}));
  const before=await geometry();
  for(const link of await links.all()){
   const span=link.locator("span");
   await link.hover();
   await expect.poll(()=>span.evaluate(el=>getComputedStyle(el,"::after").opacity)).toBe("1");
   expect(await span.evaluate(el=>getComputedStyle(el,"::after").transform)).toBe("none");
   expect(await geometry()).toEqual(before);
  }
  await page.mouse.move(2,2);
  await expect.poll(()=>links.last().locator("span").evaluate(el=>getComputedStyle(el,"::after").opacity)).toBe("0");
  expect(await geometry()).toEqual(before);
  await page.keyboard.press("Tab");
  await links.first().focus();
  await expect.poll(()=>links.first().locator("span").evaluate(el=>getComputedStyle(el,"::after").opacity)).toBe("1");
  expect(await geometry()).toEqual(before);
 });
});
