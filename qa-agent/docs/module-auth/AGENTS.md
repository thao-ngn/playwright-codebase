# Auth — QA Agent Notes

## Scope

Login form controls, credential login, password recovery entry point, and logout/session invalidation for WP-Admin (`/wp-login.php` -> `/wp-admin/`).

## Entry Points

- Login form: `/wp-login.php`
- Password recovery form: `/wp-login.php?action=lostpassword`
- Dashboard after successful login: `/wp-admin/`
- Logout: hover the "Howdy, ..." account menu on `/wp-admin/`, then click "Log Out"

## Page Objects & Fixtures

- `pages/login.page.ts` — `LoginPage`: `goto()`, `login(username, password)`, `fillUsername()`, `fillPassword()`, `submitWithEnter()`, `setRememberMe(checked)`, `openPasswordRecovery()`, `getErrorMessage()`; locator accessors `rememberMeCheckboxLocator()`, `recoveryUsernameInputLocator()`.
- `pages/dashboard.page.ts` — `DashboardPage`: `logout()`, `waitForWidgetsLoaded()` (used after login and before logout).
- `login.spec.ts` and `login-form.spec.ts` import `test`/`expect` from `@playwright/test` (unauthenticated flows, no fixture).
- `logout.spec.ts` imports `@fixtures/auth.fixture` (`authenticatedPage` logs in through `LoginPage`).
- Admin credentials come from `requiredEnv('ADMIN_USER')` / `requiredEnv('ADMIN_PASS')` in `@environment/config`.

## Test Data & Cleanup

- No data is created or deleted by these tests.
- Failed-login tests reuse the admin username with a fixed wrong password (`wrong-password`, `sample-password`) or a fixed non-existent username (`nonexistent-login-user`).
- Sessions end when the Playwright context closes; no manual cleanup is needed.

## Gotchas

- Successful login redirects to `/wp-admin/`; always wait for dashboard widgets (`DashboardPage.waitForWidgetsLoaded()`) instead of asserting on the URL alone.
- Repeated wrong-password submissions can trigger rate limiting on the shared site. Do not add loops of invalid logins or duplicate failed-login cases in CI.
- `LoginPage.getErrorMessage()` waits for `#login_error` to be visible and returns trimmed text. Assert that the message is non-empty rather than matching exact wording (WP messages vary by error type and locale).
- Submitting empty credentials can stay on `/wp-login.php` without rendering `#login_error`; assert `toHaveURL(/wp-login\.php/)` instead of expecting an error notice.
- The password field label is matched with `{ exact: true }` because "Password" also appears in other labels/hints.
- Logout depends on CSS hover: `DashboardPage.logout()` hovers the `Howdy, ...` link before clicking "Log Out".
- After logout, revisiting `/wp-admin/` or pressing browser Back must stay on `/wp-login.php` — this is asserted in `logout.spec.ts` (cookies cleared via `context().clearCookies()` as well).

## Current Coverage

| Spec | Describe block | Tests |
|---|---|---|
| `tests/e2e/auth/login.spec.ts` | `Login` | 8 |
| `tests/e2e/auth/login-form.spec.ts` | `Login form` | 5 |
| `tests/e2e/auth/logout.spec.ts` | `Logout` | 3 |

Full inventory: [test-cases.md](./test-cases.md).

## Gaps & Next Cases

- Password recovery submission (validate the form UI only; sending real recovery emails from the shared site is out of scope).
- "Remember Me" persistence across a new browser context (needs storage-state handling).
- Redirect back to the originally requested WP-Admin URL after login (deep-link redirect).
- Exact error message variants are intentionally not asserted; keep them flexible unless the wording is stable.

## Related Docs

- `project-documentations/01-website-feature.md` §1 Login
- `qa-agent/docs/AGENTS.md`
- `qa-agent/AGENTS.md`
