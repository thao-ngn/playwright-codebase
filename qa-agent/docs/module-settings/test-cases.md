# Settings — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `SETTINGS-TC-01` | Changes the permalink structure to "Post name" | Positive | P1 | Yes | `tests/e2e/settings/settings.spec.ts` | `changes the permalink structure to Post name` |
| `SETTINGS-TC-02` | Changes the permalink structure to "Day and name" | Positive | P1 | Yes | `tests/e2e/settings/settings.spec.ts` | `changes the permalink structure to Day and name` |
| `SETTINGS-TC-03` | Changes the permalink structure to a custom format | Positive | P1 | Yes | `tests/e2e/settings/settings.spec.ts` | `changes the permalink structure to a custom format` |
| `SETTINGS-TC-04` | Removes invalid characters from a custom permalink structure | Negative | P2 | Yes | `tests/e2e/settings/settings.spec.ts` | `removes invalid characters from a custom permalink structure` |
| `SETTINGS-TC-05` | Preserves an empty custom permalink structure when the value is cleared | Negative | P2 | Yes | `tests/e2e/settings/settings.spec.ts` | `preserves an empty custom permalink structure when the value is cleared` |
| `SETTINGS-TC-06` | Unauthenticated users are redirected to login when opening Permalinks | Access control | P0 | Yes | `tests/e2e/settings/settings.spec.ts` | `redirects unauthenticated users to login when opening Permalinks` |

## Not Automated Yet

| Suggested ID | Title | Type | Priority | Automated | Notes |
|---|---|---|---|---|---|
| `SETTINGS-TC-07` | Updates the site title in General settings and restores it | Positive | P2 | Planned | Must restore the previous value in `afterEach` |
| `SETTINGS-TC-08` | Post URL follows the "Post name" structure and reverts after restoring Plain | Positive | P2 | Planned | Cross-checks with `module-posts` |
