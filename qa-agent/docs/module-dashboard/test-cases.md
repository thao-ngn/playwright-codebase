# Dashboard — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `DASH-TC-01` | Unauthenticated users are redirected to login when opening the dashboard | Access control | P0 | Yes | `tests/e2e/dashboard/dashboard.spec.ts` | `redirects unauthenticated users to login when opening the dashboard` |
| `DASH-TC-02` | The four main widgets are visible after login | UI | P0 | Yes | `tests/e2e/dashboard/dashboard.spec.ts` | `shows the main widgets after login` |
| `DASH-TC-03` | Quick Draft shows title input, content input, and enabled Save Draft button | UI | P1 | Yes | `tests/e2e/dashboard/dashboard.spec.ts` | `shows the input fields and save button in Quick Draft` |
| `DASH-TC-04` | Saving a Quick Draft without a title focuses the title input and does not submit | Negative | P1 | Yes | `tests/e2e/dashboard/dashboard.spec.ts` | `requires a title before saving a Quick Draft` |

## Not Automated Yet

| Suggested ID | Title | Type | Priority | Automated | Notes |
|---|---|---|---|---|---|
| `DASH-TC-05` | Saving a Quick Draft with title and content creates a draft | Positive | P2 | Planned | Must delete the created draft afterwards |
| `DASH-TC-06` | Activity widget shows a newly published post | Positive | P2 | Planned | Seed with `createPostViaApi`, clean up with `deletePostViaApi` |
