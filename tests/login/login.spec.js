const { test, expect } = require('@playwright/test');

test('Test site login page test', async ({ page }) => {
  await page.goto('https://corp-prd.vaave.com/user/login.dz');

  await expect(page).toHaveTitle(/Login/);

  await page.locator('#email_id').fill('mohan99@yopmail.com');
  await page.getByPlaceholder('Password').fill('Test@123');

  // Login
  await page.getByRole('button', { name: 'Submit' }).click();

  // Wait for dashboard
  await expect(page).toHaveURL(/dashboard\.dz/);

  // Handle Life Membership popup (if present)
  const popup = page.getByRole('dialog').filter({ hasText: 'Life Membership' });
  if (await popup.isVisible()) {
    page.locator('#nav-user').getByRole('link', { name: 'Dashboard' })
  }

  // Validate dashboard loaded
  //wait  page.locator('#nav-user').getByRole('link', { name: 'Dashboard' })
 
   await page.waitForTimeout(5000)
});
