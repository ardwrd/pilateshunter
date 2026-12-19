import {test,expect} from "@playwright/test";
const root="/admin/workshops/vouchers/";
const freeze=async(page:import("@playwright/test").Page)=>page.clock.setFixedTime(new Date("2026-12-18T08:00:00+07:00"));
test("R08.02 overview, voucher list, filters, details and campaign lifecycle",async({page})=>{
 await freeze(page);await page.setViewportSize({width:1440,height:900});
 await page.goto("/admin/workshops/");await page.getByRole("link",{name:"Vouchers",exact:true}).click();
 await expect(page.getByRole("heading",{name:"Voucher overview"})).toBeVisible();
 await expect(page.getByRole("link",{name:"View WORKSHOP10"})).toBeVisible();
 await page.screenshot({path:"test-results/r08-voucher-overview.png",fullPage:true});
 await page.getByRole("tab",{name:"Vouchers",exact:true}).click();await expect(page.locator(".ad-voucher-table tbody tr")).toHaveCount(3);
 await page.screenshot({path:"test-results/r08-voucher-list.png",fullPage:true});
 await page.getByRole("button",{name:"Voucher status"}).click();await page.screenshot({path:"test-results/r08-voucher-filter.png"});
 await page.getByRole("menuitemradio",{name:"Draft",exact:true}).click();await expect(page.locator(".ad-voucher-table tbody tr")).toHaveCount(1);
 await page.getByRole("link",{name:"View SCO150"}).click();await expect(page.getByRole("heading",{name:"Voucher details"})).toBeVisible();await page.screenshot({path:"test-results/r08-voucher-draft.png",fullPage:true});
 await page.getByRole("button",{name:"Enable voucher",exact:true}).click();let d=page.getByRole("dialog",{name:"Enable draft voucher?"});await expect(d).toBeVisible();await page.screenshot({path:"test-results/r08-voucher-draft-enable.png"});
 await d.getByRole("button",{name:"Enable voucher"}).click();await expect(page.locator(".ad-voucher-columns aside")).toContainText("Scheduled");
 await page.getByRole("button",{name:"Disable voucher",exact:true}).click();d=page.getByRole("dialog",{name:"Disable voucher?"});await expect(d).toContainText("Existing registrations remain unchanged");await page.screenshot({path:"test-results/r08-voucher-disable.png"});await d.getByRole("button",{name:"Disable voucher"}).click();await expect(page.locator(".ad-voucher-columns aside")).toContainText("Disabled");
 await page.screenshot({path:"test-results/r08-voucher-disabled.png",fullPage:true});
 await page.reload();await expect(page.locator(".ad-voucher-columns aside")).toContainText("Disabled");await page.getByRole("button",{name:"Enable voucher",exact:true}).click();d=page.getByRole("dialog",{name:"Enable voucher?"});await page.screenshot({path:"test-results/r08-voucher-enable.png"});await d.getByRole("button",{name:"Enable voucher"}).click();
 await page.getByRole("button",{name:"More actions"}).click();await page.screenshot({path:"test-results/r08-voucher-actions.png"});await page.getByRole("menuitem",{name:"Duplicate as draft"}).click();
 d=page.getByRole("dialog",{name:"Duplicate voucher?"});await expect(d.getByLabel("New voucher code")).toHaveValue("SCO150-COPY");await page.screenshot({path:"test-results/r08-voucher-duplicate.png"});await d.getByRole("button",{name:"Create draft"}).click();await expect(page.getByRole("heading",{name:"Voucher details"})).toBeVisible();await expect(page.locator(".ad-heading")).toContainText("SCO150-COPY");await expect(page.locator(".ad-voucher-columns aside")).toContainText("Draft");
});
test("R08.02 voucher creation, eligibility, validation, validity, edit",async({page})=>{
 await freeze(page);await page.setViewportSize({width:1440,height:900});await page.goto(root+"create/");
 await page.getByLabel("Campaign name").fill("QA campaign");await page.getByLabel("Voucher code").fill("QA CODE");await page.getByLabel("Discount value (%)").fill("110");await page.getByRole("button",{name:"Save draft"}).click();
 await expect(page.getByText("Use letters, numbers or hyphens without spaces.")).toBeVisible();await expect(page.getByText("Enter a percentage between 1 and 100.")).toBeVisible();await expect(page.getByRole("button",{name:"Save draft"})).toBeDisabled();await page.screenshot({path:"test-results/r08-voucher-validation.png",fullPage:true});
 await page.getByLabel("Voucher code").fill("QA-CODE");await page.getByLabel("Discount value (%)").fill("10");await page.screenshot({path:"test-results/r08-voucher-percentage.png",fullPage:true});
 await page.getByRole("button",{name:"Discount type"}).click();await page.getByRole("menuitemradio",{name:"Fixed amount (IDR)"}).click();await page.getByLabel("Discount value (IDR)").fill("150000");await page.screenshot({path:"test-results/r08-voucher-fixed.png",fullPage:true});
 await page.getByRole("tab",{name:"Eligibility"}).click();await page.getByRole("button",{name:"Apply to"}).click();await page.getByRole("menuitemradio",{name:"Selected workshops"}).click();await page.getByRole("button",{name:"Select workshops",exact:true}).click();
 await page.getByRole("checkbox",{name:/Corrective Exercise for Scoliosis/}).check();await page.screenshot({path:"test-results/r08-voucher-workshop-picker.png",fullPage:true});await page.getByRole("button",{name:"Apply selection"}).click();await page.getByLabel("Minimum eligible subtotal (IDR)").fill("1850000");await page.screenshot({path:"test-results/r08-voucher-eligibility.png",fullPage:true});
 await page.getByRole("tab",{name:"Usage & validity"}).click();await page.getByLabel("Total redemption limit").fill("10");await page.getByLabel("Limit per customer").fill("1");await page.screenshot({path:"test-results/r08-voucher-validity.png",fullPage:true});
 await page.getByRole("button",{name:"Save draft"}).click();await expect(page.getByRole("heading",{name:"Voucher details"})).toBeVisible();await expect(page.locator(".ad-voucher-details")).toContainText("QA-CODE");await expect(page.locator(".ad-voucher-details")).toContainText("IDR 150,000");await expect(page.locator(".ad-voucher-details")).toContainText("Corrective Exercise for Scoliosis");
 await page.getByRole("link",{name:"Edit voucher"}).click();await expect(page.getByLabel("Campaign name")).toHaveValue("QA campaign");await page.screenshot({path:"test-results/r08-voucher-edit.png",fullPage:true});await page.getByLabel("Campaign name").fill("QA updated campaign");await page.getByRole("button",{name:"Save changes"}).click();await expect(page.locator(".ad-heading")).toContainText("QA updated campaign");await page.reload();await expect(page.locator(".ad-heading")).toContainText("QA updated campaign");
});
test("R08.02 immutable redemption records, pagination and filtered CSV download",async({page})=>{
 await freeze(page);await page.goto(root+"redemptions/");
 await expect(page.locator(".ad-voucher-table tbody tr")).toHaveCount(6);await expect(page.getByText("Page 1 of 2")).toBeVisible();await page.screenshot({path:"test-results/r08-voucher-redemptions.png",fullPage:true});await page.getByRole("button",{name:"Next",exact:true}).click();await expect(page.locator(".ad-voucher-table tbody tr")).toHaveCount(2);await page.screenshot({path:"test-results/r08-voucher-redemptions-page2.png",fullPage:true});
 await page.getByLabel("Search redemption or registration ID").fill("RED-DEMO-008");await expect(page.locator(".ad-voucher-table tbody tr")).toHaveCount(1);
 await page.getByRole("button",{name:"Export",exact:true}).click();const d=page.getByRole("dialog",{name:"Export redemption history"});await page.screenshot({path:"test-results/r08-voucher-export.png"});const download=page.waitForEvent("download");await d.getByRole("button",{name:"Export CSV"}).click();expect((await download).suggestedFilename()).toBe("voucher-redemptions.csv");await expect(page.getByRole("status")).toContainText("Redemption history exported");
});
test("R08.02 voucher list loading, empty, storage error and retry",async({page})=>{
 const now=new Date("2026-12-18T08:00:00+07:00");await page.clock.install({time:now});await page.clock.pauseAt(new Date(now.getTime()+1000));await page.goto(root+"list/");
 await expect(page.locator(".ad-reg-skeleton")).toHaveCount(3);await page.screenshot({path:"test-results/r08-voucher-loading.png",animations:"disabled"});await page.clock.resume();await expect(page.getByRole("link",{name:"View WORKSHOP10"})).toBeVisible();await page.getByLabel("Search voucher code or name").fill("not-found");
 await expect(page.getByRole("heading",{name:"No vouchers found"})).toBeVisible();await page.screenshot({path:"test-results/r08-voucher-empty.png"});await page.getByRole("button",{name:"Reset filters"}).click();await expect(page.getByRole("link",{name:"View WORKSHOP10"})).toBeVisible();await page.evaluate(()=>localStorage.setItem("ph-admin-r08-vouchers","broken-json"));await page.reload();await expect(page.getByRole("heading",{name:"Unable to load vouchers"})).toBeVisible();await page.screenshot({path:"test-results/r08-voucher-error.png"});await page.evaluate(()=>localStorage.removeItem("ph-admin-r08-vouchers"));await page.getByRole("button",{name:"Try again"}).click();await expect(page.getByRole("link",{name:"View WORKSHOP10"})).toBeVisible();
});
for(const width of [1366,820,390,320])test("R08.02 responsive voucher screens "+width,async({page})=>{
 await freeze(page);await page.setViewportSize({width,height:900});const fit=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.goto(root+"list/");await expect(page.getByRole("link",{name:"View WORKSHOP10"})).toBeVisible();await fit();
 await page.goto(root+"details/?id=workshop10");await expect(page.getByRole("heading",{name:"Voucher details"})).toBeVisible();await fit();await page.getByRole("button",{name:"Disable voucher",exact:true}).click();await expect(page.getByRole("dialog")).toBeVisible();await fit();await page.getByRole("dialog").getByRole("button",{name:"Cancel"}).click();await page.getByRole("link",{name:"Edit voucher"}).click();await expect(page.getByLabel("Campaign name")).toHaveValue("Workshop early offer");await fit();
});
