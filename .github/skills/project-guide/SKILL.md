---
name: project-guide
description: Orient on this Playwright TypeScript Page Object Model repository and extend it safely. Use when onboarding to the project, setting up the environment, running or discovering tests, or adding a Page Object, fixture, utility, API helper, or feature test alongside its documentation.
---

# Project Guide

Use this skill to understand how the repository is wired and to make changes that match its structure, conventions, and documentation.

## 1. Orient

1. Read `AGENTS.md` at the repository root for rules, commands, and the repo map.
2. Skim `README.md` and the relevant docs in `project-documentations/`:
   - `01-website-feature.md` — feature behavior, risks, test priorities.
   - `02-folder-design.md` — folder and file responsibilities.
   - `03-pom-design.md`, `04-utils-design.md`, `05-fixture-design.md` — design patterns.
   - `06-coding-convention-design.md` — naming, async, assertions, TypeScript, git rules.
3. Open one existing spec, its Page Object, and any fixture it uses before editing.

## 2. Set Up the Environment

1. Node.js >= 20 and npm.
2. `npm install` then `npx playwright install`.
3. Create `.env` from `.env.example` and set `ADMIN_USER` / `ADMIN_PASS` (never commit `.env`).
4. Confirm wiring without running tests: `npx playwright test --list`.

## 3. Run Tests

- All: `npm test`
- One file: `npm test -- tests/e2e/<module>/<name>.spec.ts`
- By title: `npm test -- -g "<text>"`
- One browser: `npm test -- --project=chromium`
- List only: `npx playwright test --list`
- Report: `npm run test:report` (HTML in `./report`)

When a run is blocked (no credentials, network, or browsers), state the exact error and what stayed unverified. Do not assume success.

## 4. Extend the Framework

Follow the design docs and the dependency direction (tests -> fixtures/pages -> utils/api -> environment):

- New Page Object: `pages/<name>.page.ts` extending `BasePage`; private arrow-function locators named after the element; public action methods returning `Promise<void>`; public `<element>Locator()` accessors for assertions.
- New fixture: `fixtures/<name>.fixture.ts` exporting `test`/`expect`; clean up after `await use(...)`; merge into `fixtures/index.ts` with `mergeTests` if it should be combinable.
- New generator: add to `utils/data-generator.ts` (no Playwright imports) and keep values unique.
- New API helper: add to `api/wordpress-api.ts` with typed payloads, assert `await expect(response).toBeOK()`, and re-export from `utils/api-helper.ts`.
- New test: `tests/e2e/<module>/<kebab-case>.spec.ts`; import `test`/`expect` from the right source (authenticated -> `@fixtures/auth.fixture` or `@fixtures/index`; login/unauthenticated -> `@playwright/test`); group with `test.describe`; put negative cases under `<Module> abnormal cases`; create and clean up its own data.

Use the `create-testscript` skill for the detailed test-writing checklist.

## 5. Keep Docs in Sync

- If structure changes (new folder/file/skill), update `02-folder-design.md` and the README folder tree.
- If conventions or design decisions change, update the matching `project-documentations/` file.
- A new repeatable workflow belongs in `.github/skills/<skill-name>/SKILL.md` with `name` and `description` frontmatter.

## 6. Verify Before Finishing

1. `npx playwright test <file-path> --list` — the spec is discovered.
2. `npx playwright test <file-path>` — run the focused spec (or explain why it cannot run).
3. `npm test` or the relevant subset when changes cross modules.
4. Summarize changed files and verification status, including anything unverified.
