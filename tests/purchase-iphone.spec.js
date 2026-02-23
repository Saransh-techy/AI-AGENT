const { test, expect } = require('@playwright/test');

test('Complete purchase flow: Login, add iPhone X to cart, and checkout', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Verify page title
  await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  
  // Fill login credentials
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');
  
  // Check terms and conditions
  await page.getByRole('checkbox', { name: 'I Agree to the terms and' }).setChecked(true);
  
  // Click Sign In button
  await page.getByRole('button', { name: 'Sign In' }).click();
  
  // Wait for navigation to shop page
  await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');
  await expect(page).toHaveTitle('ProtoCommerce');
  
  // Add iPhone X to cart
  // The iPhone X product is in the first card of the product list
  await page.locator('app-card').filter({ hasText: 'iphone X' }).getByRole('button', { name: 'Add' }).click();
  
  // Verify product was added to cart (checkout counter should show 1)
  await expect(page.getByText('Checkout ( 1 )')).toBeVisible();
  
  // Navigate to checkout
  await page.getByText('Checkout ( 1 )').click();
  
  // Verify cart page is displayed with iPhone X
  // Check that iPhone X is in the cart table
  await expect(page.getByRole('heading', { name: 'iphone X' })).toBeVisible();
  
  // Verify the product details in cart
  await expect(page.getByText('by Sim cart')).toBeVisible();
  await expect(page.getByText('Status:')).toBeVisible();
  await expect(page.getByText('In Stock')).toBeVisible();
  
  // Verify price is displayed (Total should show the price)
  await expect(page.getByRole('heading', { name: '₹. 100000' })).toBeVisible();
  
  // Click Checkout button to proceed to purchase
  await page.getByRole('button', { name: 'Checkout' }).click();
  
  // Fill delivery location
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('United States');
  
  // Accept terms and conditions on checkout page
  await page.getByText('I agree with the term &').click();
  
  // Verify checkbox is checked
  const termsCheckbox = page.getByRole('checkbox', { name: 'I agree with the term & Conditions' });
  await expect(termsCheckbox).toBeChecked();
  
  // Click Purchase button
  await page.getByRole('button', { name: 'Purchase' }).click();
  
  // Verify purchase success message
  await expect(page.getByText('Success!')).toBeVisible();
  await expect(page.getByText('Thank you! Your order will be delivered in next few weeks :-)')).toBeVisible();
  
  // Verify that iPhone X was successfully added to cart and purchased
  console.log('✓ Test completed successfully: iPhone X was added to cart and order was placed');
});
