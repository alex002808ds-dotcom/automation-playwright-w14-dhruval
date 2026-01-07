import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('button', { name: 'Consent' }).click();
  await expect(page).toHaveTitle(/Automation Exercise/);
  await page.getByRole('link', { name: ' Products' }).click();
  await page.getByRole('link', { name: ' Cart' }).click();
  await expect(page).toHaveURL("https://automationexercise.com/view_cart");
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page.locator('#form')).toContainText('Login to your account');
  await expect(page.locator('#form')).toContainText('New User Signup!');
  await page.goBack({waitUntil:'load'});

  await expect(page.getByRole('link', { name: 'Website for automation' })).toBeVisible();
  await page.close();

});