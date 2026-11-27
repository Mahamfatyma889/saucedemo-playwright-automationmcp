# SauceDemo Complete Website Test Plan

## Application Overview

Complete browser QA plan for the public SauceDemo storefront, https://www.saucedemo.com/, using Playwright Test with a proposed TypeScript Page Object Model. Scope covers authentication, inventory (six products), product details, all four sort options, cart, checkout validation/overview/completion, navigation, app state, session behavior, responsive checks, and five end-to-end workflows. Demo account values are configurable through the `SAUCEDEMO_*` environment variables and documented in `.env.example`. Use only disposable demo data; the order flow is a simulated demo and no real-world transaction is performed. Existing seven tests in tests/login are preserved and included as baseline cases. The latest recorded headed results are summarized in the root README; they include failures and predate the latest synchronization edits. Total proposed scenarios: 53 (39 positive, 14 negative/validation). Browser exploration verified the standard demo account happy path, inventory/details, sorting, cart changes, required checkout fields, overview totals, completion, reset, logout, and protected inventory redirect. Mobile/tablet, special accounts, About destination, empty-cart checkout policy, and some session edge cases remain unverified. Observed follow-up items: the Dynamic Catalog menu entry did not visibly navigate; first cart access produced an unauthenticated warning but worked after re-login with cart state retained; browser console showed third-party telemetry 401s and unload policy messages, plus 404s on direct protected inventory requests. Treat these as observations to recheck, not confirmed defects.

## Test Scenarios

### 1. Authentication and Login (SD-LOGIN)

**Seed:** `tests/seed.spec.ts`

#### 1.1. SD-LOGIN-01 — Valid login [P1; positive; LoginPage]

**File:** `tests/login/SD-LOGIN-01-valid-login.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: `SAUCEDEMO_STANDARD_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.goto(), login().
    - expect: Login form is visible before entry.
  2. Fill username/password and submit Login.
    - expect: URL is /inventory.html; Swag Labs title and Products heading are visible.

#### 1.2. SD-LOGIN-02 — Invalid username [P1; negative; LoginPage]

**File:** `tests/login/SD-LOGIN-02-invalid-username.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: `invalid_user` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.goto(), login().
    - expect: Login form is visible.
  2. Submit the invalid username and valid demo password.
    - expect: Login is rejected; login page remains; alert says username and password do not match any user.

#### 1.3. SD-LOGIN-03 — Invalid password [P1; negative; LoginPage]

**File:** `tests/login/SD-LOGIN-03-invalid-password.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: `SAUCEDEMO_STANDARD_USER` / `wrong_password`. Methods: LoginPage.goto(), login().
    - expect: Login form is visible.
  2. Submit valid username with incorrect password.
    - expect: Login is rejected; the standard invalid-credentials alert is shown.

#### 1.4. SD-LOGIN-04 — Empty username [P1; negative; LoginPage]

**File:** `tests/login/SD-LOGIN-04-empty-username.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: empty username / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.goto(), login().
    - expect: Login form is visible.
  2. Leave username empty and submit.
    - expect: Login is rejected with the Username is required alert.

#### 1.5. SD-LOGIN-05 — Empty password [P1; negative; LoginPage]

**File:** `tests/login/SD-LOGIN-05-empty-password.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: `SAUCEDEMO_STANDARD_USER` / empty password. Methods: LoginPage.goto(), login().
    - expect: Login form is visible.
  2. Leave password empty and submit.
    - expect: Login is rejected with the Password is required alert.

#### 1.6. SD-LOGIN-06 — Locked-out user [P1; negative; LoginPage]

**File:** `tests/login/SD-LOGIN-06-locked-out-user.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: `SAUCEDEMO_LOCKED_OUT_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.goto(), login().
    - expect: Login form is visible.
  2. Submit locked-out demo credentials.
    - expect: Login is rejected with the locked-out alert; inventory is not shown.

#### 1.7. SD-LOGIN-07 — Logout [P1; positive; LoginPage, AppHeader, SideMenu]

**File:** `tests/login/SD-LOGIN-07-logout.spec.ts`

**Steps:**
  1. Preconditions: Fresh context. Data: `SAUCEDEMO_STANDARD_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.login(), AppHeader.openMenu(), SideMenu.logout().
    - expect: User is authenticated and inventory is visible.
  2. Open the menu and choose Logout.
    - expect: Login page returns with cleared fields; inventory is no longer visible.

#### 1.8. SD-AUTH-08 — Whitespace-only credentials [P2; negative/boundary; LoginPage]

**File:** `tests/authentication/SD-AUTH-08-whitespace-credentials.spec.ts`

**Steps:**
  1. Preconditions: Fresh logged-out context. Data: whitespace-only username and password. Methods: LoginPage.login().
    - expect: Login form is ready.
  2. Submit whitespace-only values.
    - expect: Authentication does not succeed; a clear validation or invalid-credentials message is shown.

#### 1.9. SD-AUTH-09 — problem_user account regression [P2; positive/regression; LoginPage, InventoryPage]

**File:** `tests/authentication/SD-AUTH-09-problem-user.spec.ts`

**Steps:**
  1. Preconditions: Fresh context. Data: `SAUCEDEMO_PROBLEM_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.login(), InventoryPage.readProducts().
    - expect: Record account-specific inventory rendering and verify page remains usable; compare results with standard_user baseline.

#### 1.10. SD-AUTH-10 — performance_glitch_user account regression [P2; positive/regression; LoginPage, InventoryPage]

**File:** `tests/authentication/SD-AUTH-10-performance-glitch-user.spec.ts`

**Steps:**
  1. Preconditions: Fresh context. Data: `SAUCEDEMO_PERFORMANCE_GLITCH_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.login(), InventoryPage.readProducts().
    - expect: Login and inventory complete within an explicitly chosen timeout; record any account-specific delay.

#### 1.11. SD-AUTH-11 — error_user account regression [P2; positive/regression; LoginPage, InventoryPage]

**File:** `tests/authentication/SD-AUTH-11-error-user.spec.ts`

**Steps:**
  1. Preconditions: Fresh context. Data: `SAUCEDEMO_ERROR_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.login(), InventoryPage.readProducts().
    - expect: Record account-specific inventory behavior and confirm no unexpected uncaught page failure.

#### 1.12. SD-AUTH-12 — visual_user account regression [P2; positive/regression; LoginPage, InventoryPage]

**File:** `tests/authentication/SD-AUTH-12-visual-user.spec.ts`

**Steps:**
  1. Preconditions: Fresh context. Data: `SAUCEDEMO_VISUAL_USER` / `SAUCEDEMO_PASSWORD`. Methods: LoginPage.login(), InventoryPage.readProducts().
    - expect: Inventory is available; capture account-specific visual differences for later baseline review.

### 2. Inventory, Product Listing, and Sorting (SD-INV)

**Seed:** `tests/seed.spec.ts`

#### 2.1. SD-INV-01 — Inventory loads six products [P1; positive; InventoryPage]

**File:** `tests/inventory/SD-INV-01-inventory-load.spec.ts`

**Steps:**
  1. Preconditions: Fresh login with `SAUCEDEMO_STANDARD_USER`. Methods: InventoryPage.readProducts().
    - expect: Inventory heading, six product cards, product names, descriptions, prices, images, sort control, cart, and add actions are available.

#### 2.2. SD-INV-02 — Each product opens matching details [P1; positive; InventoryPage, ProductDetailsPage]

**File:** `tests/inventory/SD-INV-02-product-details-navigation.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory. Data: iterate all six product names. Methods: InventoryPage.openProduct(name), ProductDetailsPage.readProduct().
    - expect: Each selected card opens its matching product name, description, image, price, and actions.
  2. Use Back to products for each product.
    - expect: Inventory returns and the product list remains available.

#### 2.3. SD-INV-03 — Add one item from inventory [P1; positive; InventoryPage, AppHeader]

**File:** `tests/inventory/SD-INV-03-add-single-item.spec.ts`

**Steps:**
  1. Preconditions: Fresh authenticated inventory and empty cart. Data: Sauce Labs Backpack. Methods: InventoryPage.addToCart(name), AppHeader.cartCount().
    - expect: Cart badge becomes 1 and the card action changes to Remove.

#### 2.4. SD-INV-04 — Add multiple distinct items [P1; positive; InventoryPage, AppHeader]

**File:** `tests/inventory/SD-INV-04-add-multiple-items.spec.ts`

**Steps:**
  1. Preconditions: Fresh authenticated inventory. Data: Backpack and Bike Light. Methods: InventoryPage.addToCart(name), AppHeader.cartCount().
    - expect: Cart count becomes 2; both chosen cards show Remove; other cards remain addable.

#### 2.5. SD-INV-05 — Remove item from inventory [P1; positive; InventoryPage, AppHeader]

**File:** `tests/inventory/SD-INV-05-remove-from-inventory.spec.ts`

**Steps:**
  1. Preconditions: One product is in cart. Data: remove the chosen product. Methods: InventoryPage.removeFromCart(name), AppHeader.cartCount().
    - expect: Cart count decreases to zero and the card returns to Add to cart.

#### 2.6. SD-INV-06 — Sort names A to Z [P2; positive; InventoryPage]

**File:** `tests/inventory/SD-INV-06-sort-name-ascending.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory. Data: sort value az. Methods: InventoryPage.sortBy('az'), InventoryPage.productNames().
    - expect: All six product names are ordered alphabetically ascending.

#### 2.7. SD-INV-07 — Sort names Z to A [P2; positive; InventoryPage]

**File:** `tests/inventory/SD-INV-07-sort-name-descending.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory. Data: sort value za. Methods: InventoryPage.sortBy('za'), InventoryPage.productNames().
    - expect: All six product names are ordered alphabetically descending.

#### 2.8. SD-INV-08 — Sort prices low to high [P2; positive; InventoryPage]

**File:** `tests/inventory/SD-INV-08-sort-price-low-high.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory. Data: sort value lohi. Methods: InventoryPage.sortBy('lohi'), InventoryPage.productPrices().
    - expect: Prices are nondecreasing; ties preserve a stable order.

#### 2.9. SD-INV-09 — Sort prices high to low [P2; positive; InventoryPage]

**File:** `tests/inventory/SD-INV-09-sort-price-high-low.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory. Data: sort value hilo. Methods: InventoryPage.sortBy('hilo'), InventoryPage.productPrices().
    - expect: Prices are nonincreasing; ties preserve a stable order.

### 3. Product Details (SD-DETAIL)

**Seed:** `tests/seed.spec.ts`

#### 3.1. SD-DETAIL-01 — Product details content [P1; positive; ProductDetailsPage]

**File:** `tests/product-details/SD-DETAIL-01-product-content.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory. Data: Backpack ($29.99) and one additional product. Methods: InventoryPage.openProduct(name), ProductDetailsPage.readProduct().
    - expect: Details match the selected inventory card's name, description, image, and price; Add to cart is available.

#### 3.2. SD-DETAIL-02 — Add/remove from product details [P1; positive; ProductDetailsPage, AppHeader]

**File:** `tests/product-details/SD-DETAIL-02-add-and-remove-from-details.spec.ts`

**Steps:**
  1. Preconditions: Authenticated product details; empty cart. Methods: ProductDetailsPage.addToCart(), ProductDetailsPage.removeFromCart(), AppHeader.cartCount().
    - expect: Add changes to Remove and increments badge; Remove restores Add and clears badge.
  2. Return to inventory.
    - expect: Back to products returns to /inventory.html.

### 4. Cart (SD-CART)

**Seed:** `tests/seed.spec.ts`

#### 4.1. SD-CART-01 — Empty cart and continue shopping [P1; positive; CartPage]

**File:** `tests/cart/SD-CART-01-empty-cart.spec.ts`

**Steps:**
  1. Preconditions: Authenticated user with empty cart. Methods: AppHeader.openCart(), CartPage.continueShopping().
    - expect: Your Cart shows no item rows and provides Continue Shopping; continuing returns to inventory.

#### 4.2. SD-CART-02 — Cart rows and quantity [P1; positive; CartPage]

**File:** `tests/cart/SD-CART-02-cart-items-and-quantity.spec.ts`

**Steps:**
  1. Preconditions: Add two distinct products. Methods: CartPage.items(), AppHeader.cartCount().
    - expect: Each selected product appears once with quantity 1, matching name/description/price; badge equals row quantity sum.

#### 4.3. SD-CART-03 — Remove one cart item [P1; positive; CartPage, AppHeader]

**File:** `tests/cart/SD-CART-03-remove-cart-item.spec.ts`

**Steps:**
  1. Preconditions: Two distinct items in cart. Methods: CartPage.removeItem(name), AppHeader.cartCount().
    - expect: Only the selected row is removed; remaining row and badge count are correct.

#### 4.4. SD-CART-04 — Continue shopping preserves cart [P2; positive; CartPage, InventoryPage]

**File:** `tests/cart/SD-CART-04-continue-shopping-preserves-cart.spec.ts`

**Steps:**
  1. Preconditions: At least one item in cart. Methods: CartPage.continueShopping(), InventoryPage.readProducts().
    - expect: Inventory returns; selected product remains marked Remove and cart count is unchanged.

#### 4.5. SD-CART-05 — Empty-cart checkout guard [P2; negative/boundary; CartPage, CheckoutInformationPage]

**File:** `tests/cart/SD-CART-05-empty-cart-checkout-guard.spec.ts`

**Steps:**
  1. Preconditions: Authenticated empty cart. Methods: CartPage.open(), CartPage.checkout().
    - expect: No empty order can be completed; if Checkout is exposed, the application prevents finishing with zero items. Confirm expected policy before implementation.

### 5. Checkout Information and Validation (SD-CHECK)

**Seed:** `tests/seed.spec.ts`

#### 5.1. SD-CHECK-01 — All checkout fields empty [P1; negative/validation; CheckoutInformationPage]

**File:** `tests/checkout/SD-CHECK-01-empty-information.spec.ts`

**Steps:**
  1. Preconditions: Authenticated user with at least one cart item, checkout information step. Data: all fields empty. Methods: CheckoutInformationPage.continue().
    - expect: Checkout stays on information step and identifies First Name as required.

#### 5.2. SD-CHECK-02 — Missing last name [P1; negative/validation; CheckoutInformationPage]

**File:** `tests/checkout/SD-CHECK-02-missing-last-name.spec.ts`

**Steps:**
  1. Preconditions: Checkout information step. Data: first name Alex; last name and postal code empty. Methods: CheckoutInformationPage.fillFirstName(), continue().
    - expect: Checkout stays on the form and identifies Last Name as required.

#### 5.3. SD-CHECK-03 — Missing postal code [P1; negative/validation; CheckoutInformationPage]

**File:** `tests/checkout/SD-CHECK-03-missing-postal-code.spec.ts`

**Steps:**
  1. Preconditions: Checkout information step. Data: Alex / Tester / empty postal code. Methods: CheckoutInformationPage.fill(), continue().
    - expect: Checkout stays on the form and identifies Postal Code as required.

#### 5.4. SD-CHECK-04 — Whitespace-only checkout fields [P2; negative/boundary; CheckoutInformationPage]

**File:** `tests/checkout/SD-CHECK-04-whitespace-only-information.spec.ts`

**Steps:**
  1. Preconditions: Checkout information step with an item in cart. Data: whitespace-only first name, last name, postal code. Methods: CheckoutInformationPage.fill(), continue().
    - expect: Whitespace-only values do not advance checkout; an actionable validation state is shown.

#### 5.5. SD-CHECK-05 — Valid checkout information [P1; positive; CheckoutInformationPage, CheckoutOverviewPage]

**File:** `tests/checkout/SD-CHECK-05-valid-information.spec.ts`

**Steps:**
  1. Preconditions: At least one cart item. Data: Alex / Tester / 10001. Methods: CheckoutInformationPage.fill(), continue().
    - expect: Navigates to /checkout-step-two.html and displays Checkout: Overview.

#### 5.6. SD-CHECK-06 — Cancel checkout information [P2; positive; CheckoutInformationPage, CartPage]

**File:** `tests/checkout/SD-CHECK-06-cancel-information.spec.ts`

**Steps:**
  1. Preconditions: Cart contains at least one item; on information form. Methods: CheckoutInformationPage.cancel().
    - expect: Returns to cart without losing selected items or their quantities.

#### 5.7. SD-CHECK-07 — Postal code boundary values [P2; positive/boundary; CheckoutInformationPage]

**File:** `tests/checkout/SD-CHECK-07-postal-code-boundary.spec.ts`

**Steps:**
  1. Preconditions: Checkout information step. Data: non-empty alphanumeric postal code such as AB12 3CD, plus a long permitted value. Methods: CheckoutInformationPage.fill(), continue().
    - expect: Values are handled consistently with the site's actual format policy; document any length or character restriction, and never lose entered data silently.

### 6. Checkout Overview and Completion (SD-OVR / SD-ORD)

**Seed:** `tests/seed.spec.ts`

#### 6.1. SD-OVR-01 — Overview items and totals [P1; positive; CheckoutOverviewPage]

**File:** `tests/checkout/SD-OVR-01-order-totals.spec.ts`

**Steps:**
  1. Preconditions: Continue with Backpack ($29.99). Methods: CheckoutOverviewPage.items(), totals().
    - expect: Overview contains selected item, SauceCard payment, free shipping, item total $29.99, tax $2.40, and total $32.39; total equals subtotal plus tax.

#### 6.2. SD-OVR-02 — Cancel from overview [P2; positive; CheckoutOverviewPage]

**File:** `tests/checkout/SD-OVR-02-cancel-overview.spec.ts`

**Steps:**
  1. Preconditions: At checkout overview with selected item. Methods: CheckoutOverviewPage.cancel().
    - expect: Order is not completed; user returns to inventory and cart contents remain available.

#### 6.3. SD-ORD-01 — Finish simulated order [P1; positive; CheckoutOverviewPage, CheckoutCompletePage, AppHeader]

**File:** `tests/checkout/SD-ORD-01-finish-order.spec.ts`

**Steps:**
  1. Preconditions: Valid checkout information and overview with at least one item. Methods: CheckoutOverviewPage.finish(), CheckoutCompletePage.confirmation().
    - expect: Navigates to /checkout-complete.html and displays Thank you for your order! with dispatch confirmation; cart is empty.

#### 6.4. SD-ORD-02 — Back Home after completion [P2; positive; CheckoutCompletePage, InventoryPage]

**File:** `tests/checkout/SD-ORD-02-back-home-after-order.spec.ts`

**Steps:**
  1. Preconditions: Checkout completion page. Methods: CheckoutCompletePage.backHome().
    - expect: Returns to inventory with empty cart and product actions reset.

### 7. Navigation and Application State (SD-NAV)

**Seed:** `tests/seed.spec.ts`

#### 7.1. SD-NAV-01 — All Items menu action [P2; positive; AppHeader, SideMenu, InventoryPage]

**File:** `tests/navigation/SD-NAV-01-all-items.spec.ts`

**Steps:**
  1. Preconditions: Authenticated user on details/cart page. Methods: AppHeader.openMenu(), SideMenu.allItems().
    - expect: All Items closes menu and navigates to /inventory.html.

#### 7.2. SD-NAV-02 — About link destination [P2; positive/navigation; SideMenu]

**File:** `tests/navigation/SD-NAV-02-about-link.spec.ts`

**Steps:**
  1. Preconditions: Authenticated page with side menu open. Methods: SideMenu.aboutLink(). Data: expected external URL https://saucelabs.com/.
    - expect: About link resolves to the Sauce Labs public site; verify href/target without depending on external page availability.

#### 7.3. SD-NAV-03 — Reset App State [P1; positive/regression; SideMenu, InventoryPage, AppHeader]

**File:** `tests/navigation/SD-NAV-03-reset-app-state.spec.ts`

**Steps:**
  1. Preconditions: Authenticated inventory with at least one item in cart and a product marked Remove. Methods: SideMenu.resetAppState(), InventoryPage.readProducts().
    - expect: Cart badge clears and affected product actions return to Add to cart; verify the menu remains usable.

#### 7.4. SD-NAV-04 — Logout from side menu [P1; positive; AppHeader, SideMenu, LoginPage]

**File:** `tests/navigation/SD-NAV-04-logout.spec.ts`

**Steps:**
  1. Preconditions: Authenticated `SAUCEDEMO_STANDARD_USER` session. Methods: AppHeader.openMenu(), SideMenu.logout().
    - expect: Login page appears; username/password are blank; inventory is not visible.

### 8. Session and Protected Routes (SD-SESS)

**Seed:** `tests/seed.spec.ts`

#### 8.1. SD-SESS-01 — Reload preserves authenticated cart [P2; positive/regression; InventoryPage, AppHeader]

**File:** `tests/session/SD-SESS-01-reload-preserves-cart.spec.ts`

**Steps:**
  1. Preconditions: Authenticated user with one cart item. Methods: navigate to /inventory.html, reload, AppHeader.cartCount().
    - expect: Authenticated inventory remains available and item/cart badge persist after reload.

#### 8.2. SD-SESS-02 — Protected inventory after logout [P1; negative/security; LoginPage]

**File:** `tests/session/SD-SESS-02-protected-inventory-after-logout.spec.ts`

**Steps:**
  1. Preconditions: Logout completed. Data: navigate directly to /inventory.html. Methods: LoginPage.gotoProtectedRoute().
    - expect: Unauthenticated user is redirected to login with a clear access warning; no inventory content is shown.

#### 8.3. SD-SESS-03 — Protected cart after logout [P1; negative/security; LoginPage]

**File:** `tests/session/SD-SESS-03-protected-cart-after-logout.spec.ts`

**Steps:**
  1. Preconditions: Logout completed. Data: navigate directly to /cart.html. Methods: LoginPage.gotoProtectedRoute().
    - expect: Unauthenticated user is redirected to login with a cart access warning; no cart content is shown.

#### 8.4. SD-SESS-04 — Browser Back after logout [P2; negative/regression; LoginPage, InventoryPage]

**File:** `tests/session/SD-SESS-04-browser-back-after-logout.spec.ts`

**Steps:**
  1. Preconditions: Visit authenticated inventory then log out. Methods: page.goBack(), InventoryPage.readProducts().
    - expect: Protected content does not become usable from browser history; route revalidates authentication.

### 9. Responsive UI (SD-RWD)

**Seed:** `tests/seed.spec.ts`

#### 9.1. SD-RWD-01 — Responsive core-page layout [P2; positive/responsive; LoginPage, InventoryPage, CartPage, CheckoutInformationPage]

**File:** `tests/responsive/SD-RWD-01-core-pages-mobile-tablet.spec.ts`

**Steps:**
  1. Preconditions: Run in isolated contexts at agreed desktop, tablet, and mobile viewport sizes. Methods: inspect visible controls and layout on login, inventory, cart, and checkout form.
    - expect: No unintended horizontal overflow, clipped controls, overlapping product cards, or inaccessible menu/form actions; record viewport-specific issues. Not explored during this phase.

### 10. End-to-End Workflows (SD-E2E)

**Seed:** `tests/seed.spec.ts`

#### 10.1. SD-E2E-01 — Login to complete one-item order (Workflow A) [P1; positive/E2E; LoginPage, InventoryPage, CartPage, CheckoutInformationPage, CheckoutOverviewPage, CheckoutCompletePage]

**File:** `tests/e2e/SD-E2E-01-single-item-order.spec.ts`

**Steps:**
  1. Preconditions: Fresh isolated context. Data: `SAUCEDEMO_STANDARD_USER` / `SAUCEDEMO_PASSWORD`, Backpack, Alex / Tester / 10001. Methods: login, addToCart, openCart, checkout, fillInformation, continue, finish.
    - expect: User reaches completion confirmation; selected item and totals are correct; cart is empty afterward. Demo-only workflow; no real-world transaction.

#### 10.2. SD-E2E-02 — Add multiple, remove one, and checkout (Workflow B) [P1; positive/E2E; LoginPage, InventoryPage, CartPage, CheckoutInformationPage, CheckoutOverviewPage, CheckoutCompletePage]

**File:** `tests/e2e/SD-E2E-02-multiple-items-remove-one.spec.ts`

**Steps:**
  1. Preconditions: Fresh isolated context. Data: Backpack and Bike Light, remove Bike Light. Methods: login, addToCart twice, openCart, removeItem, checkout, finish.
    - expect: Cart and overview contain only Backpack; simulated order completes successfully.

#### 10.3. SD-E2E-03 — Sort, open details, and add (Workflow C) [P2; positive/E2E; LoginPage, InventoryPage, ProductDetailsPage, AppHeader]

**File:** `tests/e2e/SD-E2E-03-sort-details-add.spec.ts`

**Steps:**
  1. Preconditions: Fresh isolated context. Data: sort low-to-high; select first product. Methods: login, sortBy('lohi'), openProduct(name), addToCart().
    - expect: Sorted order is correct, selected details match product, and cart badge increments.

#### 10.4. SD-E2E-04 — Menu navigation and reset (Workflow D) [P2; positive/E2E; LoginPage, AppHeader, SideMenu, InventoryPage]

**File:** `tests/e2e/SD-E2E-04-menu-reset.spec.ts`

**Steps:**
  1. Preconditions: Fresh isolated context. Data: add two products. Methods: login, openMenu, allItems, resetAppState.
    - expect: All Items returns inventory; Reset App State clears cart and restores add actions.

#### 10.5. SD-E2E-05 — Logout and protected-page attempt (Workflow E) [P1; negative/E2E; LoginPage, AppHeader, SideMenu]

**File:** `tests/e2e/SD-E2E-05-logout-protected-page.spec.ts`

**Steps:**
  1. Preconditions: Fresh isolated context. Methods: login, openMenu, logout, navigate directly to /inventory.html.
    - expect: Logout clears the authenticated view; direct protected access redirects to login and displays access warning.
