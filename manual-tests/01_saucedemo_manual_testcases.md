# SauceDemo Manual Test Cases

## Test Suite: Add to Cart Functionality

### Test Case 1: Complete E-commerce Purchase Flow

**Test Objective**: Verify that a user can successfully navigate through the complete purchase flow from login to order completion.

**Prerequisites**: 
- SauceDemo website is accessible at https://www.saucedemo.com/
- Valid test credentials are available (standard_user / secret_sauce)

**Test Data**:
- Username: `standard_user`
- Password: `secret_sauce`
- URL: `https://www.saucedemo.com/`

---

## Manual Test Steps

### Step 1: Navigate to Login Page
1. Open a web browser
2. Navigate to `https://www.saucedemo.com/`
3. **Expected Result**: Login page is displayed with username and password fields

### Step 2: Enter Login Credentials
1. Locate the username input field
2. Enter `standard_user` in the username field
3. Locate the password input field
4. Enter `secret_sauce` in the password field
5. **Expected Result**: Credentials are entered correctly in respective fields

### Step 3: Submit Login
1. Click the "Login" button
2. **Expected Result**: User is redirected to the inventory/products page
3. **Verification**: 
   - URL should contain "inventory" 
   - Product catalog should be visible
   - Shopping cart icon should be present

### Step 4: Add Backpack to Cart
1. Locate the "Sauce Labs Backpack" product on the inventory page
2. Click the "Add to cart" button for the backpack product
3. **Expected Result**: 
   - Button text changes from "Add to cart" to "Remove"
   - Shopping cart badge shows "1" item
   - Product is added to cart

### Step 5: Proceed to Checkout
1. Click on the shopping cart icon in the top right corner
2. **Expected Result**: Cart page displays with the backpack product listed
3. Verify the backpack product details are correct:
   - Product name: "Sauce Labs Backpack"
   - Price is displayed
   - Quantity shows as 1
4. Click the "Checkout" button
5. **Expected Result**: User is redirected to checkout information page

### Step 6: Fill Address Information
1. On the checkout information page, fill in the required fields:
   - **First Name**: Enter a valid first name (e.g., "John")
   - **Last Name**: Enter a valid last name (e.g., "Doe")
   - **Postal Code**: Enter a valid postal code (e.g., "12345")
2. **Expected Result**: All required fields are populated with valid data
3. Click the "Continue" button
4. **Expected Result**: User is redirected to checkout overview page

### Step 7: Complete Order
1. On the checkout overview page, verify order details:
   - Product name and description
   - Price breakdown (item total, tax, total)
   - Payment and shipping information
2. **Expected Result**: All order details are correct and displayed properly
3. Click the "Finish" button
4. **Expected Result**: Order completion page is displayed

### Step 8: Verify Order Completion
1. **Expected Results**:
   - Success message is displayed (e.g., "Thank you for your order!")
   - Order confirmation details are shown
   - "Back Home" button is available
2. Click "Back Home" button (optional)
3. **Expected Result**: User is redirected back to the inventory page

---

## Test Validation Criteria

### ✅ Pass Criteria:
- User can successfully log in with valid credentials
- Product can be added to cart successfully
- Cart displays correct product and quantity
- Checkout process completes without errors
- Address information is accepted and processed
- Order is successfully placed and confirmed
- All page transitions work correctly

### ❌ Fail Criteria:
- Login fails with valid credentials
- Product cannot be added to cart
- Cart does not update correctly
- Checkout process encounters errors
- Address validation fails unexpectedly
- Order cannot be completed
- Any unexpected errors or broken functionality

---

## Additional Test Scenarios to Consider

### Boundary Testing:
- Test with empty address fields
- Test with invalid postal codes
- Test with special characters in name fields

### Negative Testing:
- Test with invalid login credentials
- Test checkout without items in cart
- Test navigation using browser back button during checkout

### Data Validation:
- Verify price calculations are correct
- Verify tax calculations (if applicable)
- Verify product details consistency across pages

---

## Notes for Test Execution:
1. Execute this test in multiple browsers (Chrome, Firefox, Safari)
2. Test on different screen resolutions/devices
3. Clear browser cache between test runs
4. Document any unexpected behavior or UI inconsistencies
5. Take screenshots of each major step for documentation
6. Record execution time for performance baseline