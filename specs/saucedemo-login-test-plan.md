# SauceDemo Login Functionality Test Plan

## Application Overview

Test the SauceDemo login flow at https://www.saucedemo.com/, covering successful authentication, invalid and missing credentials, locked-out account handling, and logout. Browser exploration confirmed the app title is “Swag Labs”; successful login with the configured standard demo account opens /inventory.html, login errors appear in an alert, and Logout from the menu returns to the login page. Demo account values are configured through the `SAUCEDEMO_*` environment variables.

## Test Scenarios

### 1. Login and logout

**Seed:** `Playwright MCP planner setup (default seed)`

#### 1.1. SD-LOGIN-01 — Valid login

**File:** `tests\login\SD-LOGIN-01-valid-login.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    - expect: The Swag Labs login form is displayed with Username and Password fields and a Login button.
  2. Enter `SAUCEDEMO_STANDARD_USER` in Username and `SAUCEDEMO_PASSWORD` in Password.
    - expect: The username and password are entered in their respective fields.
  3. Click Login.
    - expect: Authentication succeeds and the browser navigates to /inventory.html.
    - expect: The page title is Swag Labs and the Products inventory is displayed.

#### 1.2. SD-LOGIN-02 — Invalid username

**File:** `tests\login\SD-LOGIN-02-invalid-username.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    - expect: The login form is displayed.
  2. Enter `invalid_user` in Username and `SAUCEDEMO_PASSWORD` in Password.
    - expect: The entered values are present in their respective fields.
  3. Click Login.
    - expect: Login is rejected and the browser remains on the login page.
    - expect: An alert displays: “Epic sadface: Username and password do not match any user in this service”.

#### 1.3. SD-LOGIN-03 — Invalid password

**File:** `tests\login\SD-LOGIN-03-invalid-password.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    - expect: The login form is displayed.
  2. Enter `SAUCEDEMO_STANDARD_USER` in Username and an incorrect password (for example, `wrong_password`) in Password.
    - expect: The entered values are present in their respective fields.
  3. Click Login.
    - expect: Login is rejected and the browser remains on the login page.
    - expect: An alert displays: “Epic sadface: Username and password do not match any user in this service”.

#### 1.4. SD-LOGIN-04 — Empty username

**File:** `tests\login\SD-LOGIN-04-empty-username.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    - expect: The login form is displayed.
  2. Leave Username empty and enter `SAUCEDEMO_PASSWORD` in Password.
    - expect: Username remains empty and Password contains the entered value.
  3. Click Login.
    - expect: Login is rejected and the browser remains on the login page.
    - expect: An alert displays: “Epic sadface: Username is required”.

#### 1.5. SD-LOGIN-05 — Empty password

**File:** `tests\login\SD-LOGIN-05-empty-password.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    - expect: The login form is displayed.
  2. Enter `SAUCEDEMO_STANDARD_USER` in Username and leave Password empty.
    - expect: Username contains the entered value and Password remains empty.
  3. Click Login.
    - expect: Login is rejected and the browser remains on the login page.
    - expect: An alert displays: “Epic sadface: Password is required”.

#### 1.6. SD-LOGIN-06 — Locked-out user

**File:** `tests\login\SD-LOGIN-06-locked-out-user.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    - expect: The login form is displayed.
  2. Enter `SAUCEDEMO_LOCKED_OUT_USER` in Username and `SAUCEDEMO_PASSWORD` in Password.
    - expect: The entered values are present in their respective fields.
  3. Click Login.
    - expect: Login is rejected and the browser remains on the login page.
    - expect: An alert displays: “Epic sadface: Sorry, this user has been locked out.”

#### 1.7. SD-LOGIN-07 — Logout

**File:** `tests\login\SD-LOGIN-07-logout.spec.ts`

**Steps:**
  1. Precondition: Start with a fresh browser session at https://www.saucedemo.com/.
    - expect: The logged-out login form is displayed.
  2. Enter `SAUCEDEMO_STANDARD_USER` and `SAUCEDEMO_PASSWORD`, then click Login.
    - expect: Login succeeds and the browser navigates to /inventory.html.
    - expect: The Products inventory is displayed.
  3. Click Open Menu, then click Logout in the navigation menu.
    - expect: The browser returns to https://www.saucedemo.com/.
    - expect: The login form is visible with Username and Password fields cleared.
    - expect: The authenticated inventory page is no longer displayed.
