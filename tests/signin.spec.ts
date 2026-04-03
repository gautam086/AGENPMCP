import { test, expect } from '@playwright/test';

test('Sign in and add first product to cart', async ({ page }) => {
  // Increase timeout for site navigation
  page.setDefaultNavigationTimeout(60000);
  page.setDefaultTimeout(60000);

  // Navigate to the website with increased wait time
  await page.goto('https://rahulshettyacademy.com/client', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);

  // Fill in email
  const emailField = page.locator('input#userEmail');
  await emailField.waitFor({ state: 'visible', timeout: 10000 });
  await emailField.fill('gautam1@gmail.com');

  // Fill in password
  const passwordField = page.locator('input#userPassword');
  await passwordField.fill('Test101!');

  // Click sign in button
  const signInButton = page.locator('input#login');
  await signInButton.click();

  // Wait for the dashboard to load
  try {
    await page.waitForURL('**/dashboard/**', { timeout: 30000 });
  } catch (e) {
    // If URL change doesn't work, wait for products to appear
    await page.waitForTimeout(5000);
  }

  // Verify user is signed in by checking if products (cards) are displayed
  const productCards = page.locator('.card');
  await expect(productCards.first()).toBeVisible({ timeout: 10000 });

  // Get the first product card and click its "Add to Cart" button
  const firstProductCard = page.locator('.card').first();
  const addToCartButton = firstProductCard.locator('button:has-text("Add To Cart")');
  await addToCartButton.click();

  // Wait for the toast/confirmation message
  await page.waitForTimeout(2000);

  // Navigate to cart page via the cart button
  const cartButton = page.locator('button[routerlink="/dashboard/cart"]');
  await cartButton.waitFor({ state: 'visible', timeout: 10000 });
  await cartButton.click();

  // Wait for cart page to load
  try {
    await page.waitForURL('**/dashboard/cart**', { timeout: 30000 });
  } catch (e) {
    await page.waitForTimeout(5000);
  }

  // Verify we are on the cart page by checking for "My Cart" text
  const myCartText = page.locator('h1');
  await expect(myCartText).toContainText('My Cart', { timeout: 10000 });

  // Verify the product is in the cart (should have at least one item row)
  const cartRows = page.locator('[class*="cartSection"]');
  await expect(cartRows.first()).toBeVisible({ timeout: 10000 });

  console.log('✓ Test passed: Successfully signed in, added first product to cart, and verified it in the cart page');
});
