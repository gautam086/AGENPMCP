import { test } from '@playwright/test';

test('Debug - Inspect page structure', async ({ page }) => {
  // Navigate to the website
  await page.goto('https://rahulshettyacademy.com/client');
  await page.waitForLoadState('load');
  await page.waitForTimeout(2000);

  // Check if login form exists
  console.log('=== Login Form Elements ===');
  const emailField = page.locator('input#userEmail');
  const passwordField = page.locator('input#userPassword');
  const loginButton = page.locator('input#login');
  
  console.log('Email field exists:', await emailField.count() > 0);
  console.log('Password field exists:', await passwordField.count() > 0);
  console.log('Login button exists:', await loginButton.count() > 0);

  // Try to fill and login
  if (await emailField.count() > 0) {
    await emailField.fill('gautam1@gmail.com');
    await passwordField.fill('Test101!');
    await loginButton.click();
    
    // Wait for navigation
    await page.waitForTimeout(4000);
    
    console.log('\n=== After Login ===');
    console.log('Current URL:', page.url());
    
    // Check page source for product-related elements
    const pageContent = await page.content();
    
    // Look for common selectors
    const selectors = [
      '.productGrid',
      '.product-grid',
      '.products',
      '[class*="product"]',
      '.card',
      '[class*="ng-star"]',
      'div.ng-star-inserted'
    ];
    
    console.log('\n=== Checking selectors ===');
    for (const selector of selectors) {
      const count = await page.locator(selector).count();
      console.log(`${selector}: ${count}`);
    }
    
    // Check for Add to Cart button
    const addToCartButtons = page.locator('text=Add To Cart');
    console.log(`\n'Add To Cart' buttons found: ${await addToCartButtons.count()}`);
    
    // Print first 3000 chars of page content for inspection
    console.log('\n=== Page Content Sample ===');
    console.log(pageContent.substring(0, 3000));
  }
});
