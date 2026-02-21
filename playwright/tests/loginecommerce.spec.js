const { test, expect } = require('@playwright/test');

test('Login and purchase iPhone X', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Fill in login credentials
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');
  
  // Click sign in button
  await page.getByRole('button', { name: 'Sign In' }).click();
  
  // Wait for products page to load and verify we're on shop page
  await page.waitForURL('**/angularpractice/shop');
  
  // Find and click "Add to cart" for iPhone X
  const iphoneXButton = page.locator('app-card').filter({ hasText: 'iphone X $24.99' }).getByRole('button');
  
  // Add iPhone X to cart
  await iphoneXButton.click();
  
  // Verify product is added to cart by checking the checkout badge count
  const checkoutBadge = page.getByText(/Checkout \( [1-9]+/);
  await expect(checkoutBadge).toContainText('1');
  
  // Navigate to cart/checkout
  await checkoutBadge.click();
  
  // Wait for cart table to be visible
  await page.waitForSelector('table');
  
  // Verify product is in cart
  const cartProductText = page.getByRole('heading', { name: 'iphone X' });
  await expect(cartProductText).toBeVisible();
  
  // Click checkout button
  await page.getByRole('button', { name: 'Checkout' }).click();
  
 
});
