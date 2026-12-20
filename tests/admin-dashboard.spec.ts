import {test,expect} from "@playwright/test";
test("A01 approved dashboard native geometry and sample interactions",async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto("/admin/");await page.evaluate(()=>document.fonts.ready);
 await expect(page.getByRole("heading",{name:"Operations overview"})).toBeVisible();await expect(page.locator(".site-header,.footer")).toHaveCount(0);await expect(page.locator(".ph-admin-sidebar")).toHaveCSS("width","238px");await expect(page.locator(".ad-topbar")).toHaveCSS("height","72px");await expect(page.locator(".ad-kpis")).toHaveCSS("min-height","112px");await expect(page.locator(".ad-kpis article")).toHaveCount(4);await expect(page.locator(".ad-upcoming tbody tr")).toHaveCount(3);await expect(page.locator(".ad-kpis")).toContainText("IDR 47,300,000");expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:"test-results/admin-v06-1440.png",fullPage:true});
 await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ph-admin-sidebar")).toHaveCSS("width","76px");await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ph-admin-sidebar")).toHaveCSS("width","238px");
 await page.getByRole("button",{name:"View Corrective Exercise for Scoliosis",exact:true}).click();await expect(page.getByRole("dialog",{name:"Sample workshop details"})).toContainText("IDR 22,200,000");await page.getByRole("button",{name:"Close details"}).click();
 const [download]=await Promise.all([page.waitForEvent("download"),page.getByRole("button",{name:"Export report"}).click()]);expect(download.suggestedFilename()).toBe("pilates-hunter-demo-workshop-report.csv");
 await page.getByRole("button",{name:"Create event"}).click();await expect(page).toHaveURL(/admin\/workshops\/create\/$/);await expect(page.getByRole("heading",{name:"Create event",exact:true})).toBeVisible();await page.getByRole("link",{name:"View website"}).click();await expect(page.locator(".site-header")).toBeVisible();
});
test("A01 mobile admin shell is contained",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/admin/");await expect(page.getByRole("heading",{name:"Operations overview"})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ph-admin")).toHaveClass(/ad-mobile-open/);await page.getByRole("button",{name:"Close navigation",exact:true}).click();await expect(page.locator(".ph-admin")).not.toHaveClass(/ad-mobile-open/);await expect(page.getByRole("button",{name:"Toggle sidebar"})).toBeFocused();await page.getByRole("button",{name:"Toggle sidebar"}).click();await page.keyboard.press("Escape");await expect(page.locator(".ph-admin")).not.toHaveClass(/ad-mobile-open/);await page.getByRole("button",{name:"Toggle sidebar"}).click();await page.getByRole("button",{name:"Dismiss navigation backdrop"}).click();await expect(page.locator(".ph-admin")).not.toHaveClass(/ad-mobile-open/);
});

for(const width of [768,820,1024,1180,1280,1366,1440])test("Upcoming workshops columns stay contained at "+width,async({page})=>{
 await page.setViewportSize({width,height:900});await page.goto("/admin/");await page.evaluate(()=>document.fonts.ready);
 const table=page.locator(".ad-upcoming table");await expect(table.locator("tbody tr")).toHaveCount(3);
 async function check(){
  const result=await table.evaluate(el=>{const failures:string[]=[];const wrap=el.parentElement!;for(const [index,row] of Array.from(el.querySelectorAll("tbody tr")).entries()){const cells=row.querySelectorAll("td");const paid=cells[2],status=cells[3],view=cells[4];for(const [cell,selector] of [[paid,".ad-capacity"],[paid,".ad-progress"],[status,".ad-status"],[view,"button"]] as const){const child=cell.querySelector(selector);if(!child){failures.push(selector+" missing");continue}const a=cell.getBoundingClientRect(),b=child.getBoundingClientRect();if(b.left<a.left-1||b.right>a.right+1)failures.push("row "+index+" "+selector+" crosses its cell");}const badge=status.querySelector(".ad-status")!;if(badge.scrollWidth>badge.clientWidth+1)failures.push("badge text clipped");}return {failures,pageFits:document.documentElement.scrollWidth<=innerWidth+1,localScroll:wrap.scrollWidth>wrap.clientWidth,tableWidth:el.getBoundingClientRect().width,wrapWidth:wrap.clientWidth}});
  expect(result.failures).toEqual([]);expect(result.pageFits).toBeTruthy();if(result.tableWidth>result.wrapWidth+1)expect(result.localScroll).toBeTruthy();
 }
 await check();await page.screenshot({path:"test-results/admin-upcoming-"+width+"-expanded.png",fullPage:true});
 await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ph-admin-sidebar")).toHaveCSS("width","76px");await page.waitForTimeout(300);await check();await page.screenshot({path:"test-results/admin-upcoming-"+width+"-collapsed.png",fullPage:true});
 const view=page.getByRole("button",{name:"View Corrective Exercise for Scoliosis",exact:true});await view.click();await expect(page.getByRole("dialog",{name:"Sample workshop details"})).toBeVisible();await page.getByRole("button",{name:"Close details"}).click();
});


// Regression: cosmetic ad filters may hide a generic ad-sidebar selector.
// Test real geometry, not just absence of horizontal overflow.
for(const [route] of [
 ["/admin/","Operations overview"],
 ["/admin/workshops/","Workshop"],
 ["/admin/finance/","Finance"],
 ["/admin/studios/","Studio overview"],
 ["/admin/classes/","Class"],
 ["/admin/academy/","Academy overview"]
])test("Admin shell fills desktop viewport with legacy ad filter on "+route,async({page})=>{
 await page.setViewportSize({width:1920,height:960});await page.goto(route);
 await expect(page.locator(".ph-admin-main main h1")).toBeVisible();
 const sidebar=page.getByRole("complementary",{name:"Administration sidebar"}),main=page.locator(".ph-admin-main");
 await page.addStyleTag({content:".ad-sidebar,#ad-sidebar,.ad-main{display:none!important}"});
 await expect(sidebar).toBeVisible();await expect(sidebar).toHaveCSS("width","238px");
 const geometry=async()=>main.evaluate(el=>{const b=el.getBoundingClientRect();return {x:b.x,width:b.width,right:b.right,viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth}});
 const g=await geometry();expect(g.x).toBeCloseTo(238,0);expect(g.width).toBeGreaterThan(1500);expect(g.right).toBeCloseTo(g.viewport,0);expect(g.scrollWidth).toBeLessThanOrEqual(g.viewport+1);
 // Even if an extension targets the renamed sidebar, the main content
 // must never auto-flow into the narrow sidebar grid track.
 const style=await page.addStyleTag({content:".ph-admin-sidebar{display:none!important}"});
 const hidden=await geometry();expect(hidden.width).toBeGreaterThan(1500);expect(hidden.x).toBeCloseTo(238,0);
 await style.evaluate(e=>{e.parentNode?.removeChild(e)});await expect(sidebar).toBeVisible();
 await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(sidebar).toHaveCSS("width","76px");
 const collapsed=await geometry();expect(collapsed.width).toBeGreaterThan(1700);expect(collapsed.x).toBeCloseTo(76,0);
 await page.screenshot({path:"test-results/admin-shell-"+route.split("/").filter(Boolean).join("-")+"-1920.png",fullPage:true});
});
test("Admin shell legacy ad filter does not block mobile drawer",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/admin/academy/");await expect(page.getByRole("heading",{name:"Academy overview"})).toBeVisible();
 await page.addStyleTag({content:".ad-sidebar,#ad-sidebar,.ad-main{display:none!important}"});
 const shell=page.locator(".ph-admin-main");expect(await shell.evaluate(el=>el.getBoundingClientRect().width)).toBeGreaterThan(380);
 await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.getByRole("complementary",{name:"Administration sidebar"})).toBeVisible();
 await page.getByRole("button",{name:"Close navigation",exact:true}).click();await expect(page.getByRole("button",{name:"Toggle sidebar"})).toBeFocused();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});
