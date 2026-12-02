import { test,expect } from '@playwright/test';
test('dashboard and deep link',async({page})=>{await page.goto('/#products');await expect(page.getByRole('heading',{name:'محصولات',exact:true})).toBeVisible();await expect(page.getByRole('table').first()).toBeVisible()});
test('auth routes',async({page})=>{await page.goto('/login');await expect(page.getByRole('heading',{name:'ورود به حساب کاربری'})).toBeVisible();await page.getByRole('link',{name:'ثبت‌نام کنید'}).click();await expect(page.getByRole('heading',{name:'ایجاد حساب کاربری'})).toBeVisible()});
