# AGENTS.md (qa-agent/docs)

> Rules for creating and maintaining the QA agent documentation in `qa-agent/docs/`. Read `qa-agent/AGENTS.md` first.

## Purpose

These docs capture what the QA agent knows about each WP-Admin module — scope, entry points, Page Objects, fixtures, test data and cleanup, gotchas, and the current test case inventory — so the agent can plan and automate tests without re-exploring the application and the codebase every time.

They do **not** replace:

- root `AGENTS.md` — framework rules, commands, guardrails;
- `project-documentations/` — framework design (folder structure, POM, utils, fixtures, conventions);
- the code itself — `pages/`, `fixtures/`, `tests/` are the source of truth for exact locators and steps.

## Folder Convention

```text
qa-agent/
├── AGENTS.md                     # QA agent entry point + module index
└── docs/
    ├── AGENTS.md                 # This file: doc rules, templates, module index
    └── module-<module>/
        ├── AGENTS.md             # Module knowledge for the QA agent
        └── test-cases.md         # Living test case inventory
```

- One folder per module, named `module-<module>`.
- `<module>` must match the existing test folder name `tests/e2e/<module>/` (for example `module-auth` <-> `tests/e2e/auth/`).
- When a new module is added to `tests/e2e/`, create its `module-<module>/` folder and register it in the module index below, plus in `qa-agent/AGENTS.md`, `project-documentations/02-folder-design.md`, and `README.md`.

## Required Files per Module

| File | Purpose |
|---|---|
| `AGENTS.md` | Module knowledge: scope, entry points, Page Object & fixtures, test data & cleanup, gotchas, current coverage, gaps & next cases, related docs. |
| `test-cases.md` | Test case inventory: unique IDs, titles, type, priority, automation status, and the mapping to spec file + exact `test()` title. |

## `AGENTS.md` Template (per module)

```md
# <Module> — QA Agent Notes

## Scope
## Entry Points
## Page Objects & Fixtures
## Test Data & Cleanup
## Gotchas
## Current Coverage
## Gaps & Next Cases
## Related Docs
```

- Describe **behavior and traps**, not code: link to the Page Object and tests instead of copying locators or full method bodies.
- `Gotchas` must be concrete and actionable (what to wait for, which click order, which global state to restore).
- `Gaps & Next Cases` lists candidate test cases that are not automated yet, so the next agent can pick them up.

## `test-cases.md` Template

```md
# <Module> — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `<MODULE>-TC-01` | ... | Positive | P0 | Yes | `tests/e2e/<module>/<file>.spec.ts` | exact `test()` title |
```

- **ID**: `<MODULE>-TC-<nn>` with a short uppercase module code (`AUTH`, `DASH`, `MEDIA`, `POSTS`, `SETTINGS`, `USERS`); never reuse a retired ID.
- **Type**: `Positive` | `Negative` | `UI` | `Access control`.
- **Priority**: `P0` (core flow, blocks other tests) | `P1` (important) | `P2` (secondary) | `P3` (nice to have).
- **Automated**: `Yes` (spec exists and the test is discovered) | `No` (documented only) | `Planned` (next up, listed in `Gaps & Next Cases`).
- **Spec** and **Test title** must match the code exactly so the case can be found with `npx playwright test -g "<test title>"`.
- For `No` / `Planned` rows, leave `Spec` and `Test title` empty (`-`).

## Maintenance Rules

1. Update `test-cases.md` in the same change as the spec: new tests get a row, renamed tests get the new title, removed tests are deleted (or re-listed as `No` if still relevant).
2. Only mark `Automated: Yes` after the spec is discovered with `npx playwright test <file-path> --list`.
3. Report the actual run status in your summary. If a run is blocked (`.env`, credentials, network, browsers), keep the case as-is and state what stayed unverified — do not mark it passed.
4. When behavior or gotchas change, update the module `AGENTS.md` (`Gotchas`, `Current Coverage`, `Gaps & Next Cases`).
5. Never write credentials, `.env` values, tokens, or personal data into any doc.
6. Keep docs short and factual; prefer tables and links over prose. If something belongs to the framework design, update `project-documentations/` instead.

## Module Index

| Module | Code | Docs | Test cases | Tests |
|---|---|---|---|---|
| `auth` | `AUTH` | [module-auth/AGENTS.md](./module-auth/AGENTS.md) | [module-auth/test-cases.md](./module-auth/test-cases.md) | `tests/e2e/auth/` |
| `dashboard` | `DASH` | [module-dashboard/AGENTS.md](./module-dashboard/AGENTS.md) | [module-dashboard/test-cases.md](./module-dashboard/test-cases.md) | `tests/e2e/dashboard/` |
| `media` | `MEDIA` | [module-media/AGENTS.md](./module-media/AGENTS.md) | [module-media/test-cases.md](./module-media/test-cases.md) | `tests/e2e/media/` |
| `posts` | `POSTS` | [module-posts/AGENTS.md](./module-posts/AGENTS.md) | [module-posts/test-cases.md](./module-posts/test-cases.md) | `tests/e2e/posts/` |
| `settings` | `SETTINGS` | [module-settings/AGENTS.md](./module-settings/AGENTS.md) | [module-settings/test-cases.md](./module-settings/test-cases.md) | `tests/e2e/settings/` |
| `users` | `USERS` | [module-users/AGENTS.md](./module-users/AGENTS.md) | [module-users/test-cases.md](./module-users/test-cases.md) | `tests/e2e/users/` |
