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
