
const{test,expect} = require('@playwright/test');
test('Home page', async ({ page }) => {    
await page.goto('http://dztest.vaave.com');
 const pageTitle= await page.title();
await console.log ('page title is', pageTitle)
await expect(page).toHaveTitle('The Official Alumni Network of Institution')
await page.close();

})