import {test,expect} from '@playwright/test';
test('inline price editor persists and can cancel',async({page})=>{
 await page.goto('/#products');
 const row=page.getByRole('row').filter({hasText:'هدفون'});
 await expect(row).toBeVisible();
 await row.getByRole('button',{name:'ویرایش قیمت',exact:true}).click();
 const input=row.getByRole('spinbutton',{name:'ویرایش قیمت',exact:true});
 await input.fill('179');
 await input.press('Enter');
 await expect(row.getByText('۱۷۹ دلار',{exact:true})).toBeVisible();
 await page.reload();
 await expect(row.getByText('۱۷۹ دلار',{exact:true})).toBeVisible();
 await row.getByRole('button',{name:'ویرایش قیمت',exact:true}).click();
 await input.fill('888');
 await input.press('Escape');
 await expect(row.getByText('۱۷۹ دلار',{exact:true})).toBeVisible();
});
test('language and dark theme persist across dashboard and auth',async({page},testInfo)=>{
 await page.goto('/#appearance');
 await expect(page.getByRole('heading',{level:1,name:'ظاهر',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'تاریک',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.getByRole('button',{name:'English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await expect(page.locator('html')).toHaveAttribute('dir','ltr');
 await expect(page.getByRole('heading',{level:1,name:'Appearance',exact:true})).toBeVisible();
 await page.goto('/#products');
 await expect(page.getByRole('heading',{level:1,name:'Products',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Columns',exact:true})).toBeVisible();
 await page.screenshot({path:testInfo.outputPath('products-dark-en.png'),fullPage:true,animations:'disabled'});
 await page.goto('/login');
 await expect(page.getByRole('heading',{name:'Sign in to your account',exact:true})).toBeVisible();
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.screenshot({path:testInfo.outputPath('login-dark-en.png'),fullPage:true,animations:'disabled'});
 await page.getByRole('button',{name:'Switch to Persian',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('dir','rtl');
 await expect(page.getByRole('heading',{name:'ورود به حساب کاربری',exact:true})).toBeVisible();
});
test('representative light layouts have no document overflow',async({page},testInfo)=>{
 for(const [path,name] of [['/','dashboard'],['/#product-new','form'],['/register','register'],['/components','playground']]){
   await page.goto(path);
   await expect(page.getByRole('heading',{level:1}).first()).toBeVisible();
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(2);
   await page.screenshot({path:testInfo.outputPath(name+'-light-fa.png'),fullPage:true,animations:'disabled'});
 }
});
