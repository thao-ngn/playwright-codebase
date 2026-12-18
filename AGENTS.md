# AGENTS.md

> Guidance for AI coding agents working in this repository. Read this first, then follow the design docs in `project-documentations/` and the skills in `.github/skills/`.

## Project Overview

- Playwright end-to-end test suite for **WP-Admin** at `pw-practice-dev.playwrightvn.com/wp-admin`.
- Language: TypeScript (`strict`), CommonJS. Runner: `@playwright/test` (v1.63+).
- Architecture: Page Object Model (POM) with custom fixtures, shared utils, and WordPress REST API helpers for seeding/cleanup.
- Requirements: Node.js >= 20, npm.

## Commands

| Task | Command |
|---|---|
| Run all tests | `npm test` |
| Run one file | `npm test -- tests/e2e/auth/login.spec.ts` |
| Run tests matching a title | `npm test -- -g "creates a post"` |
| One browser project | `npm test -- --project=chromium` |
| List discovered tests (no run) | `npx playwright test --list` |
| Interactive UI mode | `npm run test:ui` |
| Headed (visible browser) | `npm run test:headed` |
| Open latest HTML report | `npm run test:report` |
| Install browsers | `npx playwright install` |

- Config: `playwright.config.ts` -> `testDir: ./tests`, `fullyParallel: true`, projects **chromium / firefox / webkit**, 2 retries + 1 worker when `process.env.CI`, trace on first retry.
- HTML report writes to `./report` with `open: 'never'`. `playwright-report/` is not used by the current config.

## Environment

- Copy `.env.example` to `.env` and fill values. `.env` is gitignored — never commit secrets.
- Variables: `BASE_URL` (defaults to `https://pw-practice-dev.playwrightvn.com` in `environment/config.ts`), `ADMIN_USER`, `ADMIN_PASS`.
- Always read configuration through `environment/config.ts`:
  - `environment.baseURL` for the base URL.
  - `requiredEnv('ADMIN_USER')` / `requiredEnv('ADMIN_PASS')` for credentials (throws a clear error when missing).
- Never hard-code URLs, usernames, or passwords in tests, pages, or fixtures.

## Repository Map

```text
tests/e2e/<module>/*.spec.ts   UI end-to-end tests grouped by feature
pages/*.page.ts                Page Object classes (one per WP-Admin area)
fixtures/                      Custom fixtures (auth, test user) + merged index
api/wordpress-api.ts           WordPress REST API helpers + payload types
utils/                         data-generator, api-helper re-exports, wait-helper
environment/config.ts          Env loading + requiredEnv()
test-data/                     Static test data
project-documentations/        Feature analysis, POM/fixture/utils/convention design
qa-agent/AGENTS.md             QA agent entry point (workflow, module index)
qa-agent/docs/AGENTS.md        Rules/templates for module docs
qa-agent/docs/module-<name>/   Per-module QA notes (AGENTS.md) + test-cases.md
.github/skills/                Repo-scoped agent skills (SKILL.md per skill)
.github/workflows/             GitHub Actions CI
```

- Path aliases (`tsconfig.json`): `@pages/*`, `@fixtures/*`, `@utils/*`, `@test-data/*`, `@api/*`, `@environment/*`. Use aliases in imports instead of deep relative paths (same-folder imports like `./base.page` are fine).
- `tests/example.spec.ts` is the untouched Playwright scaffold (targets playwright.dev), independent of the WP-Admin app.

## Architecture Patterns

### Page Objects (`pages/`)
- Every page class `extends BasePage` (`pages/base.page.ts`) and represents one WP-Admin area.
- `BasePage` exposes `protected readonly page`, `goto(path)`, and `waitForToast(message?)`.
- Define locators as private arrow-function fields named after the element, e.g. `private submitButton = () => this.page.getByRole('button', { name: 'Log In' });`.
- Expose named action methods returning `Promise<void>` (e.g. `login()`, `createPost()`, `deleteUser()`).
- When a test must assert on a specific element, add a public `<element>Locator()` accessor returning the Locator (e.g. `emailInputLocator()`, `uploadErrorNoticeLocator()`). Do not reach into the DOM from tests otherwise.
- Page classes import `expect` from `@playwright/test` for in-page wait/assert helpers.

### Fixtures (`fixtures/`)
- `auth.fixture.ts` exports `test` + `expect` and provides `authenticatedPage` (test-level; logs in through `LoginPage`).
- `user.fixture.ts` provides `testUser` — seeds a user via the API, yields `{ id, username, email, password }`, then deletes it after `use()`.
- `fixtures/index.ts` merges both with `mergeTests` and re-exports `expect`.
- Choose the right import:
  - Authenticated UI flow -> `import { test, expect } from '@fixtures/auth.fixture'` or `@fixtures/index` (when `testUser` is needed).
  - Login, failed auth, or unauthenticated/redirect checks -> `@playwright/test` (tests alias it `test as unauthenticatedTest` when mixing in the same file).
- Fixtures must clean up after themselves (cleanup runs after `await use(...)`).

### Utils and API
- `utils/data-generator.ts` is framework-agnostic (no Playwright imports) and returns unique values (`randomEmail`, `randomUsername`, `randomPassword`, `randomPostTitle`). Prefer it over hard-coded data.
- `utils/wait-helper.ts` holds WP-Admin waits (`waitForWpNotice`, `waitForSpinnerToDisappear`).
- `api/wordpress-api.ts` holds REST helpers (`createUserViaApi`, `deleteUserViaApi`, `createPostViaApi`, `deletePostViaApi`) and types (`UserPayload`, `CreatedUser`). `utils/api-helper.ts` re-exports them.
- Assert API responses with `await expect(response).toBeOK()` before reading the body.

## Coding Conventions

- Naming: test files `kebab-case.spec.ts`; page files `kebab-case.page.ts` with `PascalCase` class names; variables/functions `camelCase`; constants `UPPER_SNAKE_CASE`.
- Async: always `await` Playwright actions; never mix `.then()` with `async/await`.
- Assertions: prefer web-first (`toBeVisible`, `toHaveText`, `toHaveURL`, `toBeEnabled`, `toBeChecked`, `toBeFocused`). Avoid reading state into a boolean and comparing manually.
- Locator order: `getByRole` > `getByLabel` > `getByText` > `getByTestId` > CSS > XPath (last resort). Avoid position-based selectors (`nth-child`) unless unavoidable.
- TypeScript: `strict` plus `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`. Avoid `any`; type all API payloads/complex data. Add a comment for any non-null assertion (`!`).
- Tests: independent and order-agnostic; group by `test.describe('<Module>')`; put negative/edge cases under `test.describe('<Module> abnormal cases')`. Use `beforeEach`/`afterEach` for shared setup/cleanup.
- Every test creates the data it needs and removes data it creates (UI or API) so the shared environment stays clean.

## Feature-Specific Gotchas

- **Login**: successful login redirects to `/wp-admin/`; wait for dashboard widgets. Repeated wrong passwords can trigger rate limiting — avoid loops of invalid logins in CI.
- **Dashboard**: widgets (`#dashboard_right_now`, `#dashboard_activity`, `#dashboard_quick_press`, `#dashboard_primary`) load via AJAX; call `DashboardPage.waitForWidgetsLoaded()`.
- **Posts**: Gutenberg editor is slow; publishing is two clicks (Publish -> confirm Publish). `PostsPage.createPost` handles this.
- **Media**: upload input is hidden — use `setInputFiles`; wait for the uploading spinner `.media-item.uploading` to detach. `deleteFile` accepts the confirm dialog via `page.once('dialog', ...)`.
- **Users**: deleting prompts to reassign/delete content; `deleteUser(username, reassignTo?)` covers both. Prefer the API-seeded `testUser` for destructive flows.
- **Settings**: changing Permalinks affects the whole site — restore `Plain` in `afterEach` (`SettingsPage.resetToDefault()`).

## Guardrails (Do / Don't)

- Do not commit `.env`, `node_modules/`, `report/`, `playwright-report/`, or `test-results/`.
- Do not put DOM selectors or raw Playwright actions in test files; add or extend a Page Object instead.
- Do not change a feature's tests without keeping the matching docs accurate: the module `AGENTS.md` and `test-cases.md` in `qa-agent/docs/module-<module>/`, the matching doc in `project-documentations/`, and the folder maps (`02-folder-design.md`, `README.md`) when structure changes.
- Do not add dependencies without need; the stack is intentionally minimal (Playwright + Node types).
- Do not claim a test passed when it could not run (missing `.env`, credentials, network, or browsers) — report the real error and what stayed unverified.
- Git: branch `feature/<name>` or `fix/<description>`; commits `<type>: <short description>` (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).

## Verification (Definition of Done)

1. New/changed specs are discovered: `npx playwright test <file-path> --list`.
2. Run the focused file: `npx playwright test <file-path>`.
3. If a run is blocked by environment, say so explicitly instead of assuming success.
4. Report the files changed and the actual command status.

## Related Skills

- `.github/skills/create-testscript/SKILL.md` — add or update test scripts.
- `.github/skills/test-report/SKILL.md` — run tests and open the HTML report.
- `.github/skills/project-guide/SKILL.md` — orient on the project and extend the framework (pages, fixtures, utils, API, docs).

> Note: `typescript` is not a direct dependency, so there is no `tsc` type-check script. Rely on Playwright's test discovery/run and keep types strict by hand.

