import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://lnx1779.ch3.dev.i.com/unify/');
  await page.getByRole('textbox', { name: 'User ID' }).click();
  await page.getByRole('textbox', { name: 'User ID' }).fill('PBarre01zcs');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('03Jul2026PB@');
  await page.getByRole('button', { name: 'Log in to Unify+' }).click();
  await page.goto('http://lnx1779.ch3.dev.i.com/unify/home.html#/desk/0');
  await page.locator('#menu #menu-left').click();
  await page.getByRole('link').nth(1).click();
  await page.getByText('Geography Builder', { exact: true }).click();
  await page.goto('http://lnx1779.ch3.dev.i.com/unify/native/appNav.html?pagename=Geography%20Builder#/native');
});