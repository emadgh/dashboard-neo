import {test,expect} from '@playwright/test';
test('dashboard and deep link',async({page})=>{
 await page.goto('/#products');
 await expect(page.getByRole('heading',{level:1,name:'محصولات',exact:true})).toBeVisible();
 await expect(page.getByRole('table').first()).toBeVisible();
 await page.reload();
 await expect(page.getByRole('heading',{level:1,name:'محصولات',exact:true})).toBeVisible();
});
test('auth routes',async({page})=>{
 await page.goto('/login');
 await expect(page.getByRole('heading',{name:'ورود به حساب کاربری'})).toBeVisible();
 await page.getByRole('link',{name:'ثبت‌نام کنید'}).click();
 await expect(page.getByRole('heading',{name:'ایجاد حساب کاربری'})).toBeVisible();
});
test('advanced table search and selection',async({page})=>{
 await page.goto('/#products');
 const table=page.getByRole('table').first();
 await expect(table).toBeVisible();
 await page.getByRole('textbox',{name:'جستجو در محصولات',exact:true}).fill('هدفون');
 await expect(table.getByText('هدفون',{exact:true})).toBeVisible();
 await expect(table.getByText('کوله‌پشتی آبی',{exact:true})).toHaveCount(0);
 await table.getByRole('checkbox',{name:'انتخاب تمام رکوردهای این صفحه'}).check();
 await expect(page.getByText('۱ رکورد انتخاب شد',{exact:true})).toBeVisible();
});
test('command opens and navigates',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'جستجوی سراسری'}).click();
 const dialog=page.getByRole('dialog',{name:'دسترسی سریع'});
 await expect(dialog).toBeVisible();
 await dialog.getByRole('option',{name:'ثبت محصول',exact:true}).click();
 await expect(page.getByRole('heading',{level:1,name:'ثبت محصول',exact:true})).toBeVisible();
});
test('public demo API',async({request})=>{
 const response=await request.get('/api/demo/catalog');
 expect(response.ok()).toBeTruthy();
 const body=await response.json();
 expect(body.demo).toBe(true);
 expect(body.products.length).toBeGreaterThan(0);
});
