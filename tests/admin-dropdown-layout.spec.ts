import {test,expect,type Page,type Locator} from "@playwright/test";

async function layout(page:Page,trigger?:Locator){
 const shell=await page.evaluate(()=>{
  const geometry=(el:Element)=>{const {x,width}=el.getBoundingClientRect();return {x,width}};
  return {clientWidth:document.documentElement.clientWidth,body:geometry(document.body),shell:geometry(document.querySelector(".ph-admin")!),main:geometry(document.querySelector(".ph-admin-main")!),content:geometry(document.querySelector(".ad-content")!),marginRight:getComputedStyle(document.body).marginRight};
 });
 if(!trigger)return shell;
 // The trigger is aria-hidden while its modal is open, so measure the DOM
 // using its stable CSS selector instead of a role-based locator.
 const box=await trigger.boundingBox();
 return {...shell,trigger:box?{x:box.x,width:box.width}:null};
}

async function simulateClassicScrollbar(page:Page){
 // Chromium CI may use overlay scrollbars; reproduce the real Windows
 // compensation even when the OS would otherwise report a zero-width gutter.
 await page.addStyleTag({content:"body[data-scroll-locked]{margin-right:15px!important}"});
}

for(const width of [1920,1366,390])test("Admin dropdown layout remains stable at "+width,async({page})=>{
 await page.setViewportSize({width,height:width===390?844:900});
 await page.goto("/admin/workshops/create/");
 await expect(page.getByRole("heading",{name:"Create event",exact:true})).toBeVisible();
 await simulateClassicScrollbar(page);
 for(const label of ["Instructor","Category"]){
  const trigger=page.locator('button[aria-label="'+label+'"]');
  await expect(trigger).toBeVisible();
  const before=await layout(page,trigger);
  await trigger.click();
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(page.locator("body")).toHaveAttribute("data-scroll-locked",/^\d+$/);
  await expect.poll(()=>layout(page,trigger)).toEqual(before);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveAttribute("data-scroll-locked",/./);
  await expect(trigger).toBeFocused();
  await expect.poll(()=>layout(page,trigger)).toEqual(before);
 }
 const category=page.locator('button[aria-label="Category"]');
 await category.click();
 await page.getByRole("menuitemradio",{name:"Corrective exercise",exact:true}).click();
 await expect(category).toContainText("Corrective exercise");
 await expect(page.locator("body")).not.toHaveAttribute("data-scroll-locked",/./);
});

test("Admin action dropdown and confirmation dialog preserve layout and scroll lock",async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 await page.goto("/admin/workshops/scoliosis/");
 const actions=page.getByRole("button",{name:"More actions",exact:true});
 await expect(actions).toBeVisible();
 await simulateClassicScrollbar(page);
 const before=await layout(page);
 await actions.click();
 await expect(page.getByRole("menu")).toBeVisible();
 await expect(page.locator("body")).toHaveAttribute("data-scroll-locked",/^\d+$/);
 await expect.poll(()=>layout(page)).toEqual(before);
 await page.getByRole("menuitem",{name:"Duplicate event",exact:true}).click();
 const dialog=page.getByRole("dialog",{name:"Duplicate this event?"});
 await expect(dialog).toBeVisible();
 await expect(page.locator("body")).toHaveAttribute("data-scroll-locked",/^\d+$/);
 await expect.poll(()=>layout(page)).toEqual(before);
 await dialog.getByRole("button",{name:"Cancel",exact:true}).click();
 await expect(dialog).toHaveCount(0);
 await expect(page.locator("body")).not.toHaveAttribute("data-scroll-locked",/./);
 await expect.poll(()=>layout(page)).toEqual(before);
});
