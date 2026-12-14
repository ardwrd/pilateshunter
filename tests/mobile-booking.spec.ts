import {test,expect} from "@playwright/test";
const base="/workshops/scoliosis/";
for(const width of [320,390,414])test("M06 native mobile registration and payment "+width,async({browser})=>{
 const context=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:"reduce"});
 try{const page=await context.newPage();const fit=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.goto(base+"register/");await page.evaluate(()=>document.fonts.ready);
 await expect(page.getByLabel("Full name *",{exact:true})).toHaveCSS("height","46px");
 await expect(page.locator(".bk-summary>img")).toHaveCSS("height","150px");
 await page.getByRole("button",{name:"Continue to Payment",exact:true}).tap();await expect(page.getByText("Enter your full name.",{exact:true})).toBeVisible();await fit();
 await page.getByLabel("Full name *",{exact:true}).fill("Demo Name");await page.getByLabel("Email address *",{exact:true}).fill("demo@example.com");await page.getByLabel("WhatsApp number *",{exact:true}).fill("081200000000");
 await page.getByRole("button",{name:"Add participant",exact:true}).tap();await expect(page.locator(".bk-total strong")).toHaveText("IDR 3,700,000");await page.getByLabel("Participant 2 full name").fill("Demo Two");await page.getByLabel("Participant 2 email").fill("demo2@example.com");
 await page.getByPlaceholder("Enter code").fill("TEST");await page.getByRole("button",{name:"Apply voucher",exact:true}).tap();await expect(page.getByText("This voucher is invalid or expired.")).toBeVisible();
 await page.getByRole("checkbox",{name:/I agree to/}).check();await expect(page.getByText("All required details completed.")).toBeVisible();await fit();
 await page.screenshot({path:"test-results/m06-registration-"+width+".png",fullPage:true});
 await page.getByRole("button",{name:"Continue to Payment",exact:true}).tap();await expect(page).toHaveURL(/\/payment\/$/);await expect(page.locator(".bk-qr-placeholder")).toHaveCSS("width","188px");await expect(page.locator(".bk-total strong")).toHaveText("IDR 3,700,000");await fit();
 await page.getByRole("button",{name:"Change method"}).tap();const modal=page.getByRole("dialog");await expect(modal).toBeVisible();const b=await modal.boundingBox();expect(b!.width).toBe(width);expect(b!.y+b!.height).toBeCloseTo(844,0);await modal.getByRole("radio",{name:/Virtual account/}).check();await modal.getByRole("button",{name:"Confirm Payment Method"}).tap();await expect(page.getByText("XXXX XXXX XXXX")).toBeVisible();await fit();
 await page.getByRole("button",{name:"Change method"}).tap();await modal.getByRole("radio",{name:/Credit/}).check();await modal.getByRole("button",{name:"Confirm Payment Method"}).tap();await expect(modal).toContainText("Continue to secure payment");await modal.getByRole("button",{name:"Close",exact:true}).tap();await expect(modal).not.toBeVisible();
 await page.getByLabel("Demo payment outcome").selectOption("checking");await page.getByRole("button",{name:"Check payment status"}).tap();await expect(modal).toContainText("Checking your payment");await modal.getByRole("button",{name:"Back to Payment"}).tap();
 await page.getByLabel("Demo payment outcome").selectOption("failed");await page.getByRole("button",{name:"Check payment status"}).tap();await expect(modal).toContainText("Payment unsuccessful");await modal.getByRole("button",{name:"Retry Payment"}).tap();
 await page.getByLabel("Demo payment outcome").selectOption("expired");await page.getByRole("button",{name:"Check payment status"}).tap();await expect(modal).toContainText("Payment expired");await modal.getByRole("button",{name:"Close",exact:true}).tap();
 await page.getByLabel("Demo payment outcome").selectOption("success");await page.getByRole("button",{name:"Check payment status"}).tap();await expect(page).toHaveURL(/\/confirmation\/$/);await expect(page.getByRole("heading",{name:"Your spot is confirmed."})).toBeVisible();await expect(page.locator(".bk-ticket-code")).toHaveCSS("width","160px");await expect(page.locator(".bk-ticket-code")).toHaveCSS("height","130px");await expect(page.locator(".bk-ticket-code")).toContainText("NOT VALID");const s=await page.locator(".bk-summary").boundingBox(),c=await page.locator(".bk-main>.bk-panel:nth-child(3)").boundingBox();expect(s!.y).toBeLessThan(c!.y);await fit();
 await page.screenshot({path:"test-results/m06-confirmation-"+width+".png",fullPage:true});
 }finally{await context.close()}
});
