# Dashboard — QA Agent Notes

## Scope

WP-Admin dashboard (`/wp-admin/`): the four default widgets (At a Glance, Activity, Quick Draft, WordPress Events and News), the Quick Draft form, and unauthenticated access.

## Entry Points

- Dashboard: `/wp-admin/`
- Account menu / logout (used by the auth module): "Howdy, ..." -> "Log Out"

## Page Objects & Fixtures

- `pages/dashboard.page.ts` — `DashboardPage`: `goto()`, `waitForWidgetsLoaded()`, `logout()`, `quickDraftTitleInput()`, `quickDraftContentInput()`, `quickDraftSaveButton()`, `saveQuickDraft()`.
- `tests/e2e/dashboard/dashboard.spec.ts` imports `@fixtures/auth.fixture`. Authenticated tests use `authenticatedPage`; the unauthenticated redirect test uses the built-in `page`.

## Test Data & Cleanup

- Widget checks and the Quick Draft abnormal case create no posts; no cleanup is needed.
- If you add a Quick Draft save with content, it creates a real draft post — delete it afterwards (UI Trash or `deletePostViaApi`).

## Gotchas

- Widgets load asynchronously via AJAX. Always call `DashboardPage.waitForWidgetsLoaded()` (asserts `#dashboard_right_now`, `#dashboard_activity`, `#dashboard_quick_press`, `#dashboard_primary` are visible) before asserting widget content.
- Widget headings are asserted with `getByText(...)` — "At a Glance", "Activity", "Quick Draft", "WordPress Events and News".
- Saving an empty Quick Draft does not post: focus moves to the title input and the URL stays `/wp-admin/`. `saveQuickDraft()` only clicks "Save Draft"; assert the focused title input.
- Widgets can be reordered by drag and drop in WP-Admin, so never assert widget order or DOM position; use specific widget locators.
- `DashboardPage.logout()` hovers "Howdy, ..." first — the logout link is only rendered/visible on hover.

## Current Coverage

| Spec | Describe block | Tests |
|---|---|---|
| `tests/e2e/dashboard/dashboard.spec.ts` | `Dashboard` | 3 |
| `tests/e2e/dashboard/dashboard.spec.ts` | `Dashboard abnormal cases` | 1 |

Full inventory: [test-cases.md](./test-cases.md).

## Gaps & Next Cases

- Quick Draft save with title + content, then verify the draft exists and delete it.
- "At a Glance" counts reflect newly created content (needs API-seeded data and cleanup).
- Activity widget shows the latest published post (seed via `createPostViaApi`, clean up with `deletePostViaApi`).
- Dashboard access after logout/session invalidation is covered in `module-auth` (`logout.spec.ts`) — do not duplicate here.

## Related Docs

- `project-documentations/01-website-feature.md` §2 Dashboard
- `qa-agent/docs/module-auth/AGENTS.md`
- `qa-agent/docs/AGENTS.md`
