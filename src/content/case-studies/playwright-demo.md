---

title: "Playwright Demo"
role: Senior QA Engineer / SDET
period: Portfolio project
summary: A self-contained end-to-end testing demo that pairs a local Swag Labs store clone with a Playwright suite covering login, inventory, cart and a three-step checkout across Chromium, Firefox and WebKit.
repo: https://github.com/maxandrezils/playwright-demo
stack: [Playwright, TypeScript, Astro, Biome, Husky, GitHub Actions]
architecture: { nodes: [Playwright Specs, Page Objects & Scenarios, Astro Swag Store, Browser Storage], caption: "Playwright builds the Astro store and serves dist/ via scripts/serve.mjs before running tests in Chromium, Firefox and WebKit. The store has no backend: session, cart and checkout state live in localStorage and sessionStorage." }
contractDiff: { title: Scenario data added, file: tests/scenarios/inventoryScenarios.ts, lines: [" export const inventoryOrderScenarios = [", " {", " testCase: \"Confirm inventory order by price (low to high).\",", " inventory_order: \"lohi\",", " heading: \"Sauce Labs Onesie\",", " },", "+ {", "+ testCase: \"Confirm inventory order by alphabet (z to a).\",", "+ inventory_order: \"za\",", "+ heading: \"Test.allTheThings() T-Shirt (Red)\",", "+ },", " ]"] }
testReport: { passed: 132, failed: 0, skipped: 0, durationSeconds: 26.8 }
---

## Context

[Playwright Demo](https://github.com/maxandrezils/playwright-demo) is a learning-focused end-to-end testing project built on a realistic problem: the Sauce Labs / Swag Labs demo store, which normally lives on the public internet. Here the store is recreated inside the same repository as an Astro site, so the tests run against a known, versioned target instead of an external site that can change without warning.

The project is entirely self-contained. The store has no backend, database or account setup: all state is kept in the browser's `localStorage` and `sessionStorage`, and the login page accepts the demo usernames with the password `secret_sauce`.

## What I built

- **Local Swag Labs store clone** (Astro) — login, inventory with sorting, product detail pages, cart, and a three-step checkout that ends in a confirmation screen. Every page is pre-rendered static HTML with client-side state, served locally by a small Node static server (`scripts/serve.mjs`).
- **Playwright suite** — 44 tests per browser project (132 total across Chromium, Firefox and WebKit) using TypeScript. The store is built and served automatically through Playwright's `webServer` configuration, so no manual server start is needed.
- **Page objects and components** — one page object per screen (`LoginPage`, `InventoryPage`, `YourCartPage`, checkout steps and confirmation) plus a shared header component for the cart badge and menu, with locators preferring stable `data-test` attributes.
- **Data-driven scenarios** — inputs and expectations live in scenario files and are turned into individual tests by looping inside `test.describe`, covering login errors, every sort option, all six products, cart removal, checkout validation and totals.
- **Tagged test suites** — `@smoke` marks the critical path (login/logout, add/remove items, cart and checkout journey; 14 tests per browser), while `@visual` marks rendered UI state and ordering checks (sort order, validation errors, confirmation screen; 8 tests per browser). These are DOM and text assertions, not pixel snapshots.
- **Tooling and CI** — Biome formats the test code, a Husky pre-commit hook runs on install, and GitHub Actions runs the full Playwright suite (uploading the HTML report as an artifact) alongside a lint workflow.

## Testing approach

- **Known target, no external dependency** — because the store is built into the repository, tests remain repeatable over time and can run offline.
- **Full user journeys** — specs exercise login and logout, inventory sorting, adding and removing every product from both the grid and detail pages, cart states, checkout field validation, order totals, cancel/back navigation, and the complete purchase path to confirmation.
- **Explicit navigation paths** — the store builds with `build.format: "file"`, so tests navigate to explicit `.html` paths such as `/checkout-step-one.html` and selectors target documented `data-test` attributes.
- **Cross-browser by default** — Chromium, Firefox and WebKit all run locally; on CI the suite retries twice with a single worker, captures traces on the first retry, and publishes an HTML report.

## Outcome

A compact, readable reference project for learning Playwright end-to-end testing with page objects, scenario tables and tagged suites against a realistic store. Known gaps are documented rather than hidden: there are no screenshot baselines, and shared menu actions such as Reset App State, All Items and unauthenticated redirects are still on the TODO list. The report figures shown on this page come from a local run of all three browser projects with the HTML reporter replaced by the list reporter.
