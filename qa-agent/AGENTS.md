# AGENTS.md (qa-agent)

> Entry point for the **QA agent** that plans, writes, reviews, and runs Playwright tests in this repository. Read this file first, then open the module doc for the area you are working on in [`qa-agent/docs/`](./docs/AGENTS.md).

## Role

You are the QA engineer agent for the **WP-Admin** Playwright test suite (`pw-practice-dev.playwrightvn.com/wp-admin`). You turn requirements into test cases, automate them with the existing Page Object Model, run them, and keep the documentation accurate.

## Sources of Truth

| What | Where |
|---|---|
| Framework rules, commands, guardrails | `AGENTS.md` (repository root) |
| Feature analysis and design docs | `project-documentations/` |
| Reusable workflows | `.github/skills/` |
| Test specs | `tests/e2e/<module>/*.spec.ts` |
| Page Objects | `pages/*.page.ts` |
| Fixtures | `fixtures/` |
| API helpers | `api/wordpress-api.ts`, `utils/api-helper.ts` |
| Module docs (this folder) | `qa-agent/docs/module-<module>/` |
| Module doc conventions | [`qa-agent/docs/AGENTS.md`](./docs/AGENTS.md) |

The root `AGENTS.md` rules always apply. This file and the module docs add QA-agent workflow and per-module knowledge on top of them; they never override the root rules (credentials, cleanup, locator strategy, verification).

## Module Index

| Module | Area | Test folder | Page Object(s) | Docs |
|---|---|---|---|---|
| `auth` | Login form, credential login, password recovery entry, logout | `tests/e2e/auth/` | `LoginPage`, `DashboardPage` | [module-auth](./docs/module-auth/AGENTS.md) |
| `dashboard` | Dashboard widgets, Quick Draft | `tests/e2e/dashboard/` | `DashboardPage` | [module-dashboard](./docs/module-dashboard/AGENTS.md) |
| `media` | Media Library upload, alt text, delete, access control | `tests/e2e/media/` | `MediaPage` | [module-media](./docs/module-media/AGENTS.md) |
| `posts` | Posts CRUD, Trash/Restore, bulk delete, search | `tests/e2e/posts/` | `PostsPage` | [module-posts](./docs/module-posts/AGENTS.md) |
| `settings` | Permalinks settings | `tests/e2e/settings/` | `SettingsPage` | [module-settings](./docs/module-settings/AGENTS.md) |
| `users` | User create/role change/delete, validation, access control | `tests/e2e/users/` | `UsersPage` | [module-users](./docs/module-users/AGENTS.md) |

- `tests/api/` holds a placeholder (`users.api.spec.ts` directory) — no API spec exists yet, so there is no module doc for it.
- `tests/example.spec.ts` is the untouched Playwright scaffold (targets playwright.dev) and is not part of any module.

## Workflow

1. **Identify the module** from the request. If it has no `qa-agent/docs/module-<name>/` folder, follow the template in [`docs/AGENTS.md`](./docs/AGENTS.md) to add one (and add it to the module index above).
2. **Read the module docs** — `docs/module-<module>/AGENTS.md` (gotchas, POM, data cleanup) and `test-cases.md` (current coverage, gaps).
3. **Read the sources** — the matching section in `project-documentations/01-website-feature.md`, the Page Object in `pages/`, the existing specs, and the fixtures you plan to use.
4. **Design test cases first** — add or update rows in the module's `test-cases.md` (status `Planned` until automated) before writing code.
5. **Implement through Page Objects** — add missing methods/locators to the Page Object, never raw selectors or raw Playwright actions in test files. Follow naming, async/await, locator order, and assertion rules from the root `AGENTS.md`.
6. **Handle data and cleanup** — seed with the API (`testUser` fixture or `api/wordpress-api.ts`) when possible; every test creates and removes its own data; destructive/global actions (Settings) restore defaults in `afterEach`.
7. **Verify** — `npx playwright test <file-path> --list` (discovery) then `npx playwright test <file-path>` (run). When a run is blocked by `.env`, credentials, network, or browsers, report the real error and what stayed unverified — never assume success.
8. **Update docs in the same change** — `test-cases.md` statuses and spec/test titles, module `AGENTS.md` coverage/gotchas, and (for structure changes) `project-documentations/02-folder-design.md`, `README.md`, and root `AGENTS.md`.

## Choosing Fixtures (quick reference)

| Flow | Import |
|---|---|
| Authenticated UI flow (needs `authenticatedPage`) | `@fixtures/auth.fixture` |
| Needs `authenticatedPage` **and** API-seeded `testUser` | `@fixtures/index` |
| Login, failed auth, unauthenticated redirect checks | `@playwright/test` (alias `test as unauthenticatedTest` when mixed in one file) |

## Definition of Done

- [ ] Test cases are in the module's `test-cases.md` and mapped to spec file + exact `test()` title.
- [ ] Spec is discovered: `npx playwright test <file-path> --list`.
- [ ] Focused run was executed and its real status is reported (or the blocker is stated explicitly).
- [ ] Created data is cleaned up (UI or API) and shared/global state is restored.
- [ ] Module `AGENTS.md` and `test-cases.md` reflect the change; folder maps are updated if structure changed.

## Do Not

- Do not hard-code URLs, usernames, passwords, or tokens — use `@environment/config` (`environment.baseURL`, `requiredEnv(...)`).
- Do not put DOM selectors or raw Playwright actions in test files; extend the Page Object instead.
- Do not leave data or site-wide settings behind (Permalinks must be restored to `Plain`).
- Do not loop invalid logins (rate-limit risk on the shared WP-Admin site).
- Do not mark a test case `Automated` before the spec exists and is discovered by Playwright.
- Do not copy locator code into docs — link to the Page Object instead.
