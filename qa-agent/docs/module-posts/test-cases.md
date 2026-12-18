# Posts — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `POSTS-TC-01` | Creates, searches for, and trashes a post | Positive | P0 | Yes | `tests/e2e/posts/posts-crud.spec.ts` | `creates, searches for, and deletes a post` |
| `POSTS-TC-02` | Edits a post title and content | Positive | P0 | Yes | `tests/e2e/posts/posts-crud.spec.ts` | `edits a post title and content` |
| `POSTS-TC-03` | Moves a post to Trash and restores it | Positive | P1 | Yes | `tests/e2e/posts/posts-crud.spec.ts` | `moves a post to Trash and restores it` |
| `POSTS-TC-04` | Bulk deletes multiple posts | Positive | P1 | Yes | `tests/e2e/posts/posts-crud.spec.ts` | `bulk deletes multiple posts` |
| `POSTS-TC-05` | Search with no matching posts shows the empty state | Negative | P1 | Yes | `tests/e2e/posts/posts-crud.spec.ts` | `shows an empty state when a search has no matching posts` |
| `POSTS-TC-06` | Unauthenticated users are redirected to login when opening the Posts list | Access control | P0 | Yes | `tests/e2e/posts/posts-crud.spec.ts` | `redirects unauthenticated users to login when opening the Posts list` |

## Not Automated Yet

| Suggested ID | Title | Type | Priority | Automated | Notes |
|---|---|---|---|---|---|
| `POSTS-TC-07` | Permanently deletes a post from Trash | Positive | P2 | Planned | Trash view -> "Delete Permanently" |
| `POSTS-TC-08` | Rejects publishing a post without a title | Negative | P2 | Planned | Gutenberg validation message |
| `POSTS-TC-09` | Saves a post as draft without publishing | Positive | P2 | Planned | Must clean up the draft |
| `POSTS-TC-10` | Filters posts by category | Positive | P3 | Planned | Needs category data or API seeding |
