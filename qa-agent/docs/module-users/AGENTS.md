# Users — QA Agent Notes

## Scope

Users list (`/wp-admin/users.php`): create a user, change role, delete a user (optionally reassigning content), validation errors on the Add New User form (`/wp-admin/user-new.php`), and unauthenticated access.

## Entry Points

- Users list: `/wp-admin/users.php`
- Add New User form: `/wp-admin/user-new.php` (via the "Add New User" link)
- Delete flow: row action "Delete" -> confirm screen with optional "Attribute all content to" reassignment and "Confirm Deletion"

## Page Objects & Fixtures

- `pages/users.page.ts` — `UsersPage`: `goto()`, `createUser(userData)`, `attemptCreateUser(userData)`, `deleteUser(username, reassignTo?)`, `changeRole(username, role)`; locator accessors `emailInputLocator()`, `creationErrorNoticeLocator()`; exported type `NewUserData`.
- `tests/e2e/users/users.spec.ts` imports `@fixtures/index` (merged fixtures): `authenticatedPage` + API-seeded `testUser`.
- `testUser` (from `fixtures/user.fixture.ts`) creates a user via `createUserViaApi` before the test and calls `deleteUserViaApi` after `use()`. It exposes `{ id, username, email, password }`.
- `requiredEnv('ADMIN_USER')` is used as the existing username (duplicate check) and as the reassignment target.

## Test Data & Cleanup

- Usernames/emails/passwords come from `randomUsername()`, `randomEmail()`, `randomPassword()` in `@utils/data-generator`.
- The UI-created user in "creates a user and changes their role" is deleted at the end of the test with `usersPage.deleteUser(username)` (no reassignment: content is deleted).
- The API-seeded `testUser` is deleted through the UI in "deletes an API-seeded user and reassigns their content to the admin"; the fixture then runs its own `deleteUserViaApi` cleanup after the test.
  - **Watch out**: that fixture cleanup calls `DELETE /wp-json/wp/v2/users/{id}` with `await expect(response).toBeOK()`. If the user was already deleted through the UI, WordPress answers 404 and the cleanup assertion can fail the test even though its assertions passed. Prefer deleting `testUser` data through the API only, or verify this path before building more tests on it.
- `attemptCreateUser()` is for negative cases (no success toast expected); `createUser()` expects "New user created.".

## Gotchas

- The password field is located via `#pass1` (the "Password" label is ambiguous because the form has multiple password fields).
- "Username" and "Email" labels are matched with `{ exact: true }` to avoid matching the table column headers.
- Invalid email format is blocked by the browser (`type="email"`), so the test asserts the input attribute, that the URL stays on `user-new.php`, and that no "New user created." notice appears — no `.notice-error` is expected in that case.
- Missing username/email, duplicate username, and duplicate email render the `.notice-error` notice (`creationErrorNoticeLocator()`); duplicate username reuses `requiredEnv('ADMIN_USER')`, duplicate email reuses `testUser.email`.
- `deleteUser(username, reassignTo?)`: with `reassignTo` it checks "Attribute all content to", selects the target by username, then clicks "Confirm Deletion"; without it, content is deleted with the user.
- `changeRole(username, role)` checks the row checkbox, selects the role in "Change role to…", clicks "Change", and expects text containing "Changed role".
- Row actions ("Delete") are only visible on row hover — `deleteUser()` hovers the row first.
- Do not create Administrator users or change the admin account's role in tests; stick to `Subscriber`/`Editor` style roles.

## Current Coverage

| Spec | Describe block | Tests |
|---|---|---|
| `tests/e2e/users/users.spec.ts` | `Users` | 3 |
| `tests/e2e/users/users.spec.ts` | `Users abnormal cases` | 5 |

Full inventory: [test-cases.md](./test-cases.md).

## Gaps & Next Cases

- API test suite for `/wp-json/wp/v2/users` (the placeholder folder `tests/api/users.api.spec.ts/` exists, but no spec is implemented yet) — create/delete via `api/wordpress-api.ts`.
- Edit a user profile (name, nickname) and change password.
- Delete a user choosing "Delete all content" explicitly.
- User list search and role filter.
- Bulk role change / bulk delete.

## Related Docs

- `project-documentations/01-website-feature.md` §7 Users
- `project-documentations/05-fixture-design.md` (`testUser` fixture)
- `project-documentations/04-utils-design.md` (API helpers)
- `qa-agent/docs/AGENTS.md`
