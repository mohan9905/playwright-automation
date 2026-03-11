import { test, expect } from '@playwright/test';

test('basic auth using credentials', async ({ browser }) => {

  // const context = await browser.newContext({
  //   httpCredentials: {
  //     username: 'admin',
  //     password: 'admin'
  //   }
  // })

  const page = await context.newPage();

  await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');

  await expect(page.locator('h3')).toHaveText('Basic Auth');
});