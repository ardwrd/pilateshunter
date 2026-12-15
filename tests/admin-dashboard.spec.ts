import {test,expect} from "@playwright/test";
test("A01 approved dashboard native geometry and sample interactions",async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto("/admin/");await page.evaluate(()=>document.fonts.ready);
 await expect(page.getByRole("heading",{name:"Operations overview"})).toBeVisible();await expect(page.locator(".site-header,.footer")).toHaveCount(0);await expect(page.locator(".ad-sidebar")).toHaveCSS("width","238px");await expect(page.locator(".ad-topbar")).toHaveCSS("height","72px");await expect(page.locator(".ad-kpis")).toHaveCSS("min-height","112px");await expect(page.locator(".ad-kpis article")).toHaveCount(4);await expect(page.locator(".ad-upcoming tbody tr")).toHaveCount(3);await expect(page.locator(".ad-kpis")).toContainText("IDR 47,300,000");expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:"test-results/admin-v06-1440.png",fullPage:true});
 await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ad-sidebar")).toHaveCSS("width","76px");await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ad-sidebar")).toHaveCSS("width","238px");
 await page.getByRole("button",{name:"View Corrective Exercise for Scoliosis",exact:true}).click();await expect(page.getByRole("dialog",{name:"Sample workshop details"})).toContainText("IDR 22,200,000");await page.getByRole("button",{name:"Close details"}).click();
 const [download]=await Promise.all([page.waitForEvent("download"),page.getByRole("button",{name:"Export report"}).click()]);expect(download.suggestedFilename()).toBe("pilates-hunter-demo-workshop-report.csv");
 await page.getByRole("button",{name:"Create event"}).click();await expect(page.getByRole("status")).toContainText("Not available");await page.getByRole("link",{name:"View website"}).click();await expect(page.locator(".site-header")).toBeVisible();
});
test("A01 mobile admin shell is contained",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/admin/");await expect(page.getByRole("heading",{name:"Operations overview"})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();await page.getByRole("button",{name:"Toggle sidebar"}).click();await expect(page.locator(".ph-admin")).toHaveClass(/ad-mobile-open/);await page.getByRole("button",{name:"Close navigation"}).click();await expect(page.locator(".ph-admin")).not.toHaveClass(/ad-mobile-open/);
});
