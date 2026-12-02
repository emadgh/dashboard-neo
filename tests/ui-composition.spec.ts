import {test,expect} from '@playwright/test';
test('JellyRadio exposes radio semantics and persists theme',async({page})=>{
 await page.goto('/#appearance');
 const group=page.getByRole('radiogroup',{name:'تم',exact:true});
 await expect(group.getByRole('radio',{name:'روشن',exact:true})).toHaveAttribute('aria-checked','true');
 await group.getByRole('radio',{name:'تاریک',exact:true}).click();
 await expect(group.getByRole('radio',{name:'تاریک',exact:true})).toHaveAttribute('aria-checked','true');
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.reload();
 await expect(group.getByRole('radio',{name:'تاریک',exact:true})).toHaveAttribute('aria-checked','true');
});
test('shadcn password group and validation',async({page})=>{
 await page.goto('/login');
 await expect(page.locator('[data-slot=input-group]').first()).toBeVisible();
 const password=page.locator('#auth-password');
 await expect(password).toHaveAttribute('type','password');
 await page.getByRole('button',{name:'نمایش گذرواژه',exact:true}).click();
 await expect(password).toHaveAttribute('type','text');
 await page.getByRole('button',{name:'ورود نمایشی',exact:true}).click();
 await expect(page.locator('#auth-email-error')).toBeVisible();
});
test('shadcn selection and confirmation cancel',async({page})=>{
 await page.goto('/#products');
 const table=page.getByRole('table').first();
 await expect(table).toBeVisible();
 await table.getByRole('checkbox',{name:'انتخاب تمام رکوردهای این صفحه'}).check();
 await page.getByRole('button',{name:'حذف',exact:true}).click();
 const confirmation=page.getByRole('alertdialog');
 await expect(confirmation).toBeVisible();
 await expect.poll(async()=>{const box=await confirmation.boundingBox();return box?.width??Infinity}).toBeLessThanOrEqual(321);
 await confirmation.getByRole('button',{name:'انصراف',exact:true}).click();
 await expect(confirmation).not.toBeVisible();
 await expect(table.getByRole('row').filter({hasText:'هدفون'})).toBeVisible();
});

test('command dialog respects compact width and viewport gutters',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'جستجوی سراسری'}).click();
 const dialog=page.getByRole('dialog',{name:'دسترسی سریع'});
 await expect(dialog).toBeVisible();
 await expect.poll(async()=>{const box=await dialog.boundingBox();return box?.width??Infinity}).toBeLessThanOrEqual(Math.min(461,(page.viewportSize()?.width??460)-31));
});

test('command header, search and footer never overlap and results scroll',async({page})=>{
 await page.goto('/');
 const trigger=page.getByRole('button',{name:'جستجوی سراسری'});
 await trigger.click();
 const dialog=page.getByRole('dialog',{name:'دسترسی سریع'});
 await expect(dialog.getByRole('heading',{name:'دسترسی سریع'})).toBeVisible();
 const input=dialog.getByRole('combobox');
 await expect(input).toBeFocused();
 const layout=await dialog.evaluate(el=>{
   const rect=(selector:string)=>el.querySelector(selector)!.getBoundingClientRect();
   const header=rect('.neo-command-header'),search=rect('[data-slot=command-input-wrapper]'),icon=rect('[data-slot=command-input-wrapper] > svg'),field=rect('[data-slot=command-input]'),list=rect('[data-slot=command-list]'),footer=rect('.neo-command-footer'),close=rect('.neo-command-close');
   const scroller=el.querySelector('[data-slot=command-list]')!;
   return {headerEnd:header.bottom,searchStart:search.top,searchEnd:search.bottom,listStart:list.top,listEnd:list.bottom,footerStart:footer.top,closeEnd:close.bottom,iconSeparate:icon.right<=field.left+1||field.right<=icon.left+1,listHeight:list.height,scrollable:scroller.scrollHeight>scroller.clientHeight};
 });
 expect(layout.headerEnd).toBeLessThanOrEqual(layout.searchStart+1);
 expect(layout.closeEnd).toBeLessThanOrEqual(layout.searchStart+1);
 expect(layout.searchEnd).toBeLessThanOrEqual(layout.listStart+1);
 expect(layout.listEnd).toBeLessThanOrEqual(layout.footerStart+1);
 expect(layout.iconSeparate).toBeTruthy();
 expect(layout.listHeight).toBeLessThanOrEqual(321);
 expect(layout.scrollable).toBeTruthy();
 await input.fill('محصولات');
 await expect(dialog.getByRole('option',{name:'محصولات',exact:true})).toBeVisible();
 await dialog.locator('.neo-command-dismiss').click();
 await expect(dialog).not.toBeVisible();
 await expect(trigger).toBeFocused();
});

test('first data column blends into table until horizontal scrolling',async({page})=>{
 await page.goto('/#products');
 const scroll=page.locator('.neo-advanced-table').first();
 await expect(scroll).toBeVisible();
 const cell=scroll.locator('tbody .neo-first-column').first();
 await expect(cell).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await expect(cell).toHaveCSS('position','sticky');
 // Force overflow even on a wide desktop viewport to exercise the sticky layer.
 await scroll.evaluate(el=>{
   const table=el.querySelector('table')!;
   table.style.minWidth=(el.clientWidth+400)+'px';
   el.scrollLeft=getComputedStyle(el).direction==='rtl'?-200:200;
 });
 await expect(scroll).toHaveAttribute('data-column-pinned','');
 await expect(cell).not.toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await scroll.evaluate(el=>{el.scrollLeft=0});
 await expect(scroll).not.toHaveAttribute('data-column-pinned','');
 await expect(cell).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
});
