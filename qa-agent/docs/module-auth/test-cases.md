# Auth — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `AUTH-TC-01` | Logs in successfully with valid admin credentials | Positive | P0 | Yes | `tests/e2e/auth/login.spec.ts` | `logs in successfully with valid credentials` |
| `AUTH-TC-02` | Shows an error when the password is incorrect | Negative | P1 | Yes | `tests/e2e/auth/login.spec.ts` | `shows an error when the password is incorrect` |
| `AUTH-TC-03` | Does not log in when username and password are both empty | Negative | P1 | Yes | `tests/e2e/auth/login.spec.ts` | `does not log in when the username and password are empty` |
| `AUTH-TC-04` | Does not log in when the username is empty | Negative | P2 | Yes | `tests/e2e/auth/login.spec.ts` | `does not log in when the username is empty` |
| `AUTH-TC-05` | Does not log in when the password is empty | Negative | P2 | Yes | `tests/e2e/auth/login.spec.ts` | `does not log in when the password is empty` |
| `AUTH-TC-06` | Does not log in when whitespace is submitted as credentials | Negative | P2 | Yes | `tests/e2e/auth/login.spec.ts` | `does not log in when whitespace is submitted as credentials` |
| `AUTH-TC-07` | Submits credentials with the Enter key | Positive | P1 | Yes | `tests/e2e/auth/login.spec.ts` | `submits credentials with the Enter key` |
| `AUTH-TC-08` | Shows an error when the username does not exist | Negative | P1 | Yes | `tests/e2e/auth/login.spec.ts` | `shows an error when the username does not exist` |
| `AUTH-TC-09` | Login form shows username, password, and submit controls | UI | P1 | Yes | `tests/e2e/auth/login-form.spec.ts` | `shows the username, password, and submit controls` |
| `AUTH-TC-10` | Password input masks entered characters | UI | P1 | Yes | `tests/e2e/auth/login-form.spec.ts` | `masks the password as it is entered` |
| `AUTH-TC-11` | Login form shows the Remember Me option and password recovery link | UI | P2 | Yes | `tests/e2e/auth/login-form.spec.ts` | `shows the remember me option and password recovery link` |
| `AUTH-TC-12` | Remember Me checkbox can be selected | UI | P2 | Yes | `tests/e2e/auth/login-form.spec.ts` | `allows the remember me option to be selected` |
| `AUTH-TC-13` | Lost password link opens the password recovery form | Positive | P1 | Yes | `tests/e2e/auth/login-form.spec.ts` | `opens the password recovery form` |
| `AUTH-TC-14` | Logout redirects to login and keeps `/wp-admin/` inaccessible | Positive | P0 | Yes | `tests/e2e/auth/logout.spec.ts` | `logs out and redirects unauthenticated users to login` |
| `AUTH-TC-15` | Browser Back after logout does not restore the dashboard | Access control | P1 | Yes | `tests/e2e/auth/logout.spec.ts` | `does not restore the dashboard after using browser back` |
| `AUTH-TC-16` | Dashboard access is blocked after authentication cookies are cleared | Access control | P1 | Yes | `tests/e2e/auth/logout.spec.ts` | `blocks dashboard access after authentication cookies are cleared` |

## Not Automated Yet

| Suggested ID | Title | Type | Priority | Automated | Notes |
|---|---|---|---|---|---|
| `AUTH-TC-17` | Remember Me persists the session in a new browser context | Positive | P2 | Planned | Requires storage-state/cookie inspection |
| `AUTH-TC-18` | Deep link to a WP-Admin page redirects back after login | Positive | P2 | Planned | Verify redirect target after authenticating |
