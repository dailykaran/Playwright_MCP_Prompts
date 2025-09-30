import { test, expect } from '@playwright/test';

test.describe('SauceDemo E-commerce Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Complete purchase flow - Add backpack to cart and checkout', async ({ page }) => {
    await test.step('Login with valid credentials', async () => {
      // Fill username and password
      await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
      await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
      
      // Click login button
      await page.getByRole('button', { name: 'Login' }).click();
      
      // Verify successful login - should be redirected to inventory page
      await expect(page).toHaveURL(/.*inventory\.html/);
      await expect(page.getByText('Products')).toBeVisible();
    });

    await test.step('Add Sauce Labs Backpack to cart', async () => {
      // Find and click "Add to cart" button for Sauce Labs Backpack
      await page.getByRole('button', { name: 'Add to cart' }).first().click();
      
      // Verify item was added to cart
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
      
      // Verify button text changed to "Remove"
      await expect(page.getByRole('button', { name: 'Remove' }).first()).toBeVisible();
    });

    await test.step('Navigate to cart and verify product', async () => {
      // Click on shopping cart
      await page.locator('[data-test="shopping-cart-link"]').click();
      
      // Verify we're on cart page
      await expect(page).toHaveURL(/.*cart\.html/);
      await expect(page.getByText('Your Cart')).toBeVisible();
      
      // Verify backpack is in cart
      await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
      await expect(page.getByText('$29.99')).toBeVisible();
      await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1');
    });

    await test.step('Proceed to checkout', async () => {
      // Click checkout button
      await page.getByRole('button', { name: 'Checkout' }).click();
      
      // Verify we're on checkout information page
      await expect(page).toHaveURL(/.*checkout-step-one\.html/);
      await expect(page.getByText('Checkout: Your Information')).toBeVisible();
    });

    await test.step('Fill address information', async () => {
      // Fill required checkout information
      await page.getByRole('textbox', { name: 'First Name' }).fill('John');
      await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
      await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
      
      // Continue to next step
      await page.getByRole('button', { name: 'Continue' }).click();
      
      // Verify we're on checkout overview page
      await expect(page).toHaveURL(/.*checkout-step-two\.html/);
      await expect(page.getByText('Checkout: Overview')).toBeVisible();
    });

    await test.step('Verify order details and complete purchase', async () => {
      // Verify product details on overview page
      await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
      await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
      
      // Verify price breakdown
      await expect(page.getByText('Item total: $29.99')).toBeVisible();
      await expect(page.getByText('Tax: $2.40')).toBeVisible();
      await expect(page.getByText('Total: $32.39')).toBeVisible();
      
      // Verify payment and shipping information
      await expect(page.getByText('Payment Information:')).toBeVisible();
      await expect(page.getByText('SauceCard #31337')).toBeVisible();
      await expect(page.getByText('Shipping Information:')).toBeVisible();
      await expect(page.getByText('Free Pony Express Delivery!')).toBeVisible();
      
      // Complete the order
      await page.getByRole('button', { name: 'Finish' }).click();
    });

    await test.step('Verify order completion', async () => {
      // Verify we're on order completion page
      await expect(page).toHaveURL(/.*checkout-complete\.html/);
      await expect(page.getByText('Checkout: Complete!')).toBeVisible();
      
      // Verify success message
      await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
      await expect(page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!')).toBeVisible();
      
      // Verify "Back Home" button is available
      await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();
    });
  });

  test('Login page validation', async ({ page }) => {
    await test.step('Verify login page elements', async () => {
      // Verify page title
      await expect(page).toHaveTitle('Swag Labs');
      
      // Verify login form elements are present
      await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
      
      // Verify accepted usernames section
      await expect(page.getByRole('heading', { name: 'Accepted usernames are:' })).toBeVisible();
      await expect(page.getByText('standard_user')).toBeVisible();
      
      // Verify password section
      await expect(page.getByRole('heading', { name: 'Password for all users:' })).toBeVisible();
      await expect(page.getByText('secret_sauce')).toBeVisible();
    });
  });

  test('Add multiple products to cart', async ({ page }) => {
    await test.step('Login', async () => {
      await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
      await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
      await page.getByRole('button', { name: 'Login' }).click();
      await expect(page).toHaveURL(/.*inventory\.html/);
    });

    await test.step('Add multiple products to cart', async () => {
      // Add Sauce Labs Backpack
      await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
      
      // Add Sauce Labs Bike Light
      await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
      
      // Add Sauce Labs Bolt T-Shirt
      await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
    });

    await test.step('Verify cart contents', async () => {
      // Go to cart
      await page.locator('[data-test="shopping-cart-link"]').click();
      
      // Verify all three products are in cart
      await expect(page.locator('[data-test="inventory-item-name"]').filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
      await expect(page.locator('[data-test="inventory-item-name"]').filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();
      await expect(page.locator('[data-test="inventory-item-name"]').filter({ hasText: 'Sauce Labs Bolt T-Shirt' })).toBeVisible();
    });
  });

  test('Remove product from cart', async ({ page }) => {
    await test.step('Login and add product', async () => {
      await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
      await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
      await page.getByRole('button', { name: 'Login' }).click();
      
      // Add product to cart
      await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    });

    await test.step('Remove product from inventory page', async () => {
      // Click remove button
      await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
      
      // Verify cart badge is no longer visible
      await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
      
      // Verify button text changed back to "Add to cart"
      await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();
    });
  });
});