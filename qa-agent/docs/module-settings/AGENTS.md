# Settings — QA Agent Notes

## Scope

Settings -> Permalinks (`/wp-admin/options-permalink.php`): switching to predefined structures ("Post name", "Day and name"), custom structure, sanitizing invalid characters, clearing the custom structure, restoring the default, and unauthenticated access. Other Settings subpages (General, Writing, Reading, Discussion) are not covered yet.

## Entry Points

- Permalinks settings: `/wp-admin/options-permalink.php`
- Restore default: select the "Plain" permalink option and save

## Page Objects & Fixtures

- `pages/settings.page.ts` — `SettingsPage`: `gotoPermalinks()`, `updatePermalink(structure)`, `attemptUpdatePermalink(structure)`, `resetToDefault()`, `expectCustomStructureValue(value)`.
- `tests/e2e/settings/settings.spec.ts` imports `@fixtures/auth.fixture` (authenticated tests use `authenticatedPage`) and aliases `test as unauthenticatedTest` from `@playwright/test` for the redirect test.
- `updatePermalink(structure)`: if a radio matching `structure` exists it is selected; otherwise "Custom Structure" is selected and `structure` is typed into the "Custom Structure" input. It then saves and expects "Permalink structure updated.".
- `attemptUpdatePermalink(structure)`: same interaction **without** waiting for the success notice (used when no notice is guaranteed).

## Test Data & Cleanup

- Permalinks affect the entire site, so `test.afterEach` inside `test.describe('Settings')` calls `SettingsPage.resetToDefault()` (sets "Plain"). Any new authenticated Settings test must stay inside that describe block (or replicate the `afterEach`) so the site is restored.
- The unauthenticated redirect test lives in `test.describe('Settings abnormal cases')` which has no `afterEach` — it never changes settings, so nothing to restore.
- No test data is created.

## Gotchas

- Restoring `Plain` in `afterEach` is mandatory; never leave a custom structure or "Post name" behind on the shared site.
- `resetToDefault()` goes through `updatePermalink('Plain')` and therefore expects the "Permalink structure updated." notice; if the site is already Plain, saving still shows the notice, but check this if the flow changes.
- WordPress sanitizes custom structures: submitting `/%postname!/` results in `/%postname%/` — assert the sanitized value with `expectCustomStructureValue()`.
- Clearing the custom structure (`attemptUpdatePermalink('')`) keeps the empty value and stays on `options-permalink.php`; it does not reliably show the updated notice, which is why the `attempt*` variant exists.
- The custom structure input is matched by label "Custom Structure"; predefined options are matched by radio role + name.
- Do not run Settings tests against production-like environments without permission; the site-wide effect is real.

## Current Coverage

| Spec | Describe block | Tests |
|---|---|---|
| `tests/e2e/settings/settings.spec.ts` | `Settings` | 5 |
| `tests/e2e/settings/settings.spec.ts` | `Settings abnormal cases` | 1 |

Full inventory: [test-cases.md](./test-cases.md).

## Gaps & Next Cases

- General settings (site title/tagline) — restore previous values after the test.
- Reading settings (posts per page, homepage display) — restore after the test.
- Discussion settings (comment moderation) — restore after the test.
- Verify a post URL after switching to "Post name" and restoring Plain.

## Related Docs

- `project-documentations/01-website-feature.md` §9 Settings
- `qa-agent/docs/AGENTS.md`
