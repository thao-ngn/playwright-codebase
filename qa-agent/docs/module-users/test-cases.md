# Users — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `USERS-TC-01` | Unauthenticated users are redirected to login when opening the Users list | Access control | P0 | Yes | `tests/e2e/users/users.spec.ts` | `redirects unauthenticated users to login when opening the Users list` |
| `USERS-TC-02` | Creates a Subscriber and changes their role to Editor, then deletes the user | Positive | P0 | Yes | `tests/e2e/users/users.spec.ts` | `creates a user and changes their role` |
| `USERS-TC-03` | Deletes an API-seeded user and reassigns their content to the admin | Positive | P1 | Yes | `tests/e2e/users/users.spec.ts` | `deletes an API-seeded user and reassigns their content to the admin` |
| `USERS-TC-04` | Rejects creating a user with an invalid email address | Negative | P1 | Yes | `tests/e2e/users/users.spec.ts` | `rejects creating a user with an invalid email address` |
| `USERS-TC-05` | Rejects creating a user without an email address | Negative | P1 | Yes | `tests/e2e/users/users.spec.ts` | `rejects creating a user without an email address` |
| `USERS-TC-06` | Rejects creating a user with an existing username | Negative | P1 | Yes | `tests/e2e/users/users.spec.ts` | `rejects creating a user with an existing username` |
| `USERS-TC-07` | Rejects creating a user with an email address that is already in use | Negative | P1 | Yes | `tests/e2e/users/users.spec.ts` | `rejects creating a user with an email address that is already in use` |
| `USERS-TC-08` | Rejects creating a user without a username | Negative | P1 | Yes | `tests/e2e/users/users.spec.ts` | `rejects creating a user without a username` |

## Not Automated Yet

| Suggested ID | Title | Type | Priority | Automated | Notes |
|---|---|---|---|---|---|
| `USERS-TC-09` | Creates and deletes a user through the WordPress REST API | Positive | P2 | Planned | Target `tests/api/users.api.spec.ts` using `api/wordpress-api.ts` |
| `USERS-TC-10` | Deletes a user and explicitly deletes all their content | Positive | P2 | Planned | Default delete path without reassignment |
| `USERS-TC-11` | Updates a user profile (name/nickname) | Positive | P2 | Planned | Restore or delete the user afterwards |
| `USERS-TC-12` | Searches the users list by username | Positive | P3 | Planned | Use the `testUser` fixture as seed |
