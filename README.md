# SauceDemo Playwright Automation

Browser automation for the public SauceDemo storefront using Playwright Test, TypeScript, and a Page Object Model. The checkout is a demo flow; it does not place real orders.

## Technologies

- Node.js 20 or newer
- TypeScript and Playwright Test
- Page Object Model test helpers and fixtures
- dotenv for optional local environment-variable loading
- GitHub Actions for CI
- Playwright MCP integration for VS Code

## Project structure

```text
.github/
  agents/       Copilot test-planning, generation, and healing agents
  workflows/    Playwright CI and Copilot setup workflows
.vscode/
  mcp.json      Playwright MCP server configuration
specs/          Test plans and Page Object Model architecture
tests/
  authentication/  Account regression scenarios
  cart/            Cart scenarios
  checkout/        Checkout, overview, and order scenarios
  components/      Shared page components
  data/            Demo account, checkout, and product data
  e2e/             End-to-end workflows
  fixtures/        Shared Playwright fixtures
  helpers/         Authentication and checkout flows
  inventory/       Inventory and sorting scenarios
  login/           Login and logout scenarios
  navigation/      Menu and navigation scenarios
  pages/           Page Object Model classes
  product-details/ Product details scenarios
  responsive/      Responsive layout scenario
  session/         Session and protected-route scenarios
playwright.config.ts
package.json
package-lock.json
```

## Setup

Install Node.js 20 or newer, then install the locked project dependencies:

```sh
npm ci
```

Install the supported Playwright browsers:

```sh
npx playwright install chromium firefox webkit
```

On Linux CI machines, install the browser system dependencies as well:

```sh
npx playwright install --with-deps chromium firefox webkit
```

### Demo account configuration

The test data uses publicly documented SauceDemo demo accounts. Environment variables can override the account names and shared demo password. Public demo defaults remain available when no overrides are set.

For local overrides, copy `.env.example` to `.env` and replace its placeholder values with the appropriate demo account values. The placeholders themselves are not valid credentials. `.env` is ignored by Git; do not commit it.

In CI, set the same `SAUCEDEMO_*` variables in the CI environment rather than creating or committing a `.env` file.

## Running tests

Run the configured suite in all configured projects:

```sh
npx playwright test
```

Run with visible browsers:

```sh
npx playwright test --headed
```

Run one configured browser project:

```sh
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Combine a project with headed mode to watch that browser:

```sh
npx playwright test --project=chromium --headed
npx playwright test --project=firefox --headed
npx playwright test --project=webkit --headed
```

## HTML report

Playwright writes its HTML report to `playwright-report/`. After a run, open it with:

```sh
npx playwright show-report
```

Test output and report folders are generated artifacts and are excluded from Git.

## Coverage and latest recorded results

The workspace contains 53 SauceDemo scenario specifications across authentication, login, inventory, product details, cart, checkout, navigation, session, responsive, and end-to-end flows. Nine scenarios are marked deferred with `test.fixme`. The latest recorded headed execution excluded those deferred scenarios and the known Reset App State scenarios SD-NAV-03 and SD-E2E-04; it ran 42 scenarios in each browser.

That execution recorded **118 passed and 8 failed out of 126**:

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 41 | 1 |
| Firefox | 41 | 1 |
| WebKit | 36 | 6 |

SD-CHECK-05 failed in all three browsers. WebKit also failed SD-CART-02, SD-CHECK-06, SD-ORD-02, SD-E2E-05, and SD-NAV-01. The results predate the most recent synchronization-only test edits; those edits have not been validated. Do not interpret this as an all-passing suite.

## Playwright MCP in VS Code

The workspace configuration at `.vscode/mcp.json` starts `playwright run-test-mcp-server` over stdio through `npx`. After installing dependencies, reload the VS Code window and enable or start the configured Playwright MCP server using the VS Code MCP controls.
