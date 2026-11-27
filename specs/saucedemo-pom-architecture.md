# SauceDemo Playwright POM Architecture

## Application Overview

Proposed TypeScript Page Object Model for SauceDemo's public demo shop. This is a design document only: no test scripts, fixtures, configuration changes, dependency changes, or application-code changes are included. Keep the existing seven login specs intact. Playwright Test's built-in page/context fixtures should provide isolated browser sessions; tests own flow and assertions, while page objects own locators and user-level interactions.

## Proposed folder structure

```text
tests/
  components/
    AppHeader.ts
    SideMenu.ts
  pages/
    LoginPage.ts
    InventoryPage.ts
    ProductDetailsPage.ts
    CartPage.ts
    CheckoutInformationPage.ts
    CheckoutOverviewPage.ts
    CheckoutCompletePage.ts
  fixtures/
    test.ts
  data/
    accounts.ts
    checkout.ts
  login/                         # existing SD-LOGIN-01 through SD-LOGIN-07; preserve
  inventory/
  product-details/
  cart/
  checkout/
  navigation/
  session/
  responsive/
  e2e/
specs/
  saucedemo-login-test-plan.md   # existing
  saucedemo-complete-website-test-plan.md
  saucedemo-pom-architecture.md
```

The folder tree is proposed only. Do not create these source or test files until separately requested. Avoid a BasePage hierarchy for now; the shared header and side menu are the only demonstrated cross-page components.

## Discovered pages and routes

| Page | Route / entry | Purpose |
| --- | --- | --- |
| Login | `/` | Credential form, demo-account guidance, login error alert |
| Inventory | `/inventory.html` | Six product cards, sort dropdown, add/remove actions |
| Product details | `/inventory-item.html?id=<productId>` | One selected product, description, price, add/remove, Back to products |
| Cart | `/cart.html` | Selected rows/quantity, remove, Continue Shopping, Checkout |
| Checkout information | `/checkout-step-one.html` | First Name, Last Name, Zip/Postal Code, Continue, Cancel, required-field error |
| Checkout overview | `/checkout-step-two.html` | Items, payment/shipping summary, subtotal, tax, total, Finish, Cancel |
| Checkout complete | `/checkout-complete.html` | Confirmation, Back Home, Generate PDF order |
| About (external) | Menu link href `https://saucelabs.com/` | External Sauce Labs destination; not followed during bounded SauceDemo exploration |

The side menu also exposes All Items, Dynamic Catalog, About, Logout, and Reset App State. All Items returns to inventory. Dynamic Catalog closed the menu but showed no visible route/content change during exploration; treat it as an unverified/possibly nonfunctional entry. Footer exposes X, Facebook, and LinkedIn external links; these were not followed.

## Page objects and reusable components

### `LoginPage`
- **Responsibility:** Login route, credential entry, submission, and authentication feedback.
- **Locators:** `[data-test="username"]`, `[data-test="password"]`, `[data-test="login-button"]`, role `alert`, and its dismiss button.
- **Methods:** `goto()`, `login(username, password)`, `errorText()`, `dismissError()`, `gotoProtectedRoute(path)`.
- **States:** fresh login form; rejected credentials/required-field alert; successful redirect to inventory; protected-route rejection after logout.

### `InventoryPage`
- **Responsibility:** Product listing, product card operations, sorting, and navigation to product details.
- **Locators:** product list/cards (`.inventory_list`, `.inventory_item`), item name/description/price/image, `[data-test="product-sort-container"]`, product-specific `add-to-cart-*` / `remove-*` controls, and product detail links.
- **Methods:** `readProducts()`, `productNames()`, `productPrices()`, `sortBy(value)`, `openProduct(name)`, `addToCart(name)`, `removeFromCart(name)`.
- **States:** six cards; sort values `az`, `za`, `lohi`, `hilo`; empty/non-empty cart badge; per-product Add to cart/Remove action.

### `ProductDetailsPage`
- **Responsibility:** Verify and act on the selected item detail view.
- **Locators:** detail name, description, price, image, add/remove action, `[data-test="back-to-products"]`.
- **Methods:** `readProduct()`, `addToCart()`, `removeFromCart()`, `backToProducts()`.
- **States:** one selected item; action toggles; cart badge synchronized; return to inventory.

### `CartPage`
- **Responsibility:** Cart content, row removal, and checkout entry.
- **Locators:** `.cart_item`, quantity, product details, product-specific remove controls, `[data-test="continue-shopping"]`, `[data-test="checkout"]`.
- **Methods:** `items()`, `removeItem(name)`, `continueShopping()`, `checkout()`.
- **States:** empty cart; one/multiple rows; quantity and badge agree; checkout guard behavior for empty cart (policy not verified).

### `CheckoutInformationPage`
- **Responsibility:** Checkout identity/address form, field validation, Continue and Cancel.
- **Locators:** `[data-test="firstName"]`, `[data-test="lastName"]`, `[data-test="postalCode"]`, `[data-test="continue"]`, `[data-test="cancel"]`, `[data-test="error"]`.
- **Methods:** `fillInformation(data)`, `continue()`, `cancel()`, `errorText()`.
- **States:** blank/partially complete form; required errors observed in order First Name, Last Name, Postal Code; successful transition to overview.

### `CheckoutOverviewPage`
- **Responsibility:** Review selected items and totals, then finish or cancel.
- **Locators:** overview item rows; payment/shipping labels; subtotal, tax, total labels; Finish and Cancel.
- **Methods:** `items()`, `totals()`, `finish()`, `cancel()`.
- **States:** matching item summary; calculated totals; order not yet completed; cancel returns without ordering.

### `CheckoutCompletePage`
- **Responsibility:** Confirm simulated order completion and return home.
- **Locators:** confirmation heading/message, `[data-test="back-to-products"]`, Generate PDF order control.
- **Methods:** `confirmation()`, `backHome()`. Add a download method only if PDF-download behavior becomes an explicit test requirement.
- **States:** completion confirmation; cart empty; Back Home returns to inventory.

### `AppHeader` component
- **Responsibility:** Shared authenticated header controls and cart count.
- **Locators:** Open Menu / Close Menu buttons, `[data-test="shopping-cart-link"]`, `.shopping_cart_badge`.
- **Methods:** `openMenu()`, `closeMenu()`, `openCart()`, `cartCount()`.
- **Use:** Composed by authenticated page objects or exposed through the fixture; do not duplicate header selectors in every page class.

### `SideMenu` component
- **Responsibility:** Shared menu actions, not a standalone route/page.
- **Locators:** `[data-test="inventory-sidebar-link"]`, `dynamic-catalog-sidebar-link`, `about-sidebar-link`, `logout-sidebar-link`, `reset-sidebar-link`.
- **Methods:** `allItems()`, `aboutHref()`, `dynamicCatalog()`, `resetAppState()`, `logout()`.
- **States:** opened/closed menu; All Items, Reset App State, Logout; external About URL. Dynamic Catalog behavior requires follow-up verification.

## Stable locator strategy

Prefer role/name or label locators for user-visible controls and SauceDemo `data-test` attributes where available. Keep product-specific selectors inside `InventoryPage`/`CartPage`; derive them from a normalized product identifier in one helper rather than repeating selector construction in specs. Use product text for readable assertions and stable data-test attributes for actions. Avoid positional selectors and brittle CSS classes for controls; the observed `.inventory_item` / `.cart_item` classes are suitable only for grouping when no semantic/test attribute exists. Keep all locator definitions encapsulated by their owning page/component.

## Test specification organization

- Keep `tests/login/SD-LOGIN-01` through `SD-LOGIN-07` unchanged; their current plan remains `specs/saucedemo-login-test-plan.md`.
- Add future specs under module folders (`inventory`, `product-details`, `cart`, `checkout`, `navigation`, `session`, `responsive`, `e2e`) as listed in the complete plan. IDs map one-to-one to scenario headings and proposed spec filenames.
- Use Playwright Test's isolated `page`/browser-context fixtures for every test; do not share mutable cart/session state between tests. Build a fresh page-object set per test from the fixture's `page`.
- Keep scenario flow, test data, expectations, and all `expect(...)` assertions in spec files. Page objects should expose clear user-level actions and read-only state methods, not business assertions or hidden test outcomes.
- Reuse login, header, menu, and checkout methods. Use named demo-account/checkout data fixtures; do not hardcode the same values across specs unnecessarily.
- Keep end-to-end workflows as a small separate suite that composes the same page objects rather than duplicating their locators or lower-level interaction code.
- The current Playwright config declares Chromium, Firefox, and WebKit desktop projects; mobile projects are commented out. This proposal does not change configuration or dependencies. Schedule viewport coverage only in a separately authorized configuration/task.

## Page object to test relationship

| Test module | Primary page objects/components |
| --- | --- |
| Authentication/login | `LoginPage`, `AppHeader`, `SideMenu` |
| Inventory/sort | `InventoryPage`, `AppHeader` |
| Product details | `InventoryPage`, `ProductDetailsPage`, `AppHeader` |
| Cart/add/remove | `InventoryPage`, `CartPage`, `AppHeader` |
| Checkout information/validation | `CartPage`, `CheckoutInformationPage` |
| Checkout overview/order completion | `CheckoutOverviewPage`, `CheckoutCompletePage`, `AppHeader` |
| Navigation/reset/logout | `AppHeader`, `SideMenu`, `InventoryPage`, `LoginPage` |
| Session/protected routes | `LoginPage`, `InventoryPage`, `CartPage` |
| Responsive | Relevant page objects, with spec-level viewport setup/assertions |
| End-to-end | Compose the same page objects for the named workflow; assertions remain in the spec |

## Design principles

1. One page object per distinct page responsibility; shared header/menu are components because they appear across pages.
2. Encapsulate selectors and browser interactions; expose explicit, intention-revealing methods.
3. Keep test assertions and expected business outcomes in specs, not page objects.
4. Use role/label locators first, `data-test` attributes for stable app-specific controls, and avoid duplicated selector logic.
5. Keep tests independent with fresh contexts; login helpers must not reuse mutable cross-test state.
6. Don't add abstractions until multiple real call sites require them; no generic `BasePage` or speculative `ProductCard` object is needed for the observed six-card catalog.
7. Cross-browser and responsive coverage should reuse the same page objects while keeping viewport/browser setup in Playwright fixtures/config only when authorized.
8. Treat external links and the unresolved Dynamic Catalog behavior as separately bounded checks; don't let third-party availability make storefront flows flaky.

## Scope and implementation status

This architecture is proposed, not implemented. Only the two requested documentation files should be added. No automation scripts, application changes, configuration edits, dependency changes, or test executions are part of the implementation phase.

## Test Scenarios

### 1. Architecture Review Checklist (documentation-only; not executable tests)

**Seed:** `tests/seed.spec.ts`

#### 1.1. POM-ARCH-01 — Page-object ownership and locator encapsulation

**File:** `specs/saucedemo-pom-architecture.md`

**Steps:**
  1. Review the proposed page/component responsibilities and locator ownership in this document.
    - expect: Each discovered page has an owner; shared header/menu controls are not duplicated; page objects do not contain business assertions.

#### 1.2. POM-ARCH-02 — Test/spec separation and isolation

**File:** `specs/saucedemo-pom-architecture.md`

**Steps:**
  1. Review the proposed fixtures, spec organization, and workflow composition.
    - expect: Specs own flow/data/assertions; fixtures use isolated contexts; existing seven login specs remain untouched; no test scripts are produced in this documentation phase.
