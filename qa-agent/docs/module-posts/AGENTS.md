# Posts — QA Agent Notes

## Scope

Posts list (`/wp-admin/edit.php`): create a post in Gutenberg, search, edit, move to Trash, restore from Trash, bulk delete, the empty search state, and unauthenticated access.

## Entry Points

- Posts list: `/wp-admin/edit.php`
- Trash view: `/wp-admin/edit.php?post_status=trash`
- New post (Gutenberg): opened through the "Add New Post" link from the list
- Edit post: title link inside the post row

## Page Objects & Fixtures

- `pages/posts.page.ts` — `PostsPage`: `goto()`, `createPost(title, content)`, `searchPost(keyword)`, `editPost(title, newTitle, content)`, `deletePost(title)`, `bulkDelete(titles)`, `restorePost(title)`, `isPostVisible(title)`; locator accessors `postTitleLocator(title)`, `noPostsFoundMessageLocator()`.
- `tests/e2e/posts/posts-crud.spec.ts` imports `test`/`expect` from `@fixtures/auth.fixture` (`authenticatedPage`) and aliases `test as unauthenticatedTest` from `@playwright/test` for the redirect test in the same file.
- API helpers exist but are unused here: `createPostViaApi` / `deletePostViaApi` in `@utils/api-helper` (`api/wordpress-api.ts`).

## Test Data & Cleanup

- Titles come from `randomPostTitle()` (`@utils/data-generator`) so each run is unique and parallel-safe.
- Every test creates its post(s) through the UI and removes them in the same test: CRUD/edit/restore tests finish with `deletePost(title)` (Trash); the bulk delete test removes all posts with the "Move to Trash" bulk action.
- Note: trashed posts are not permanently deleted — the trash view accumulates items unless emptied. Keep titles unique so search assertions stay reliable.
- `randomUsername()` is reused in the empty-search case to build a title that cannot match.

## Gotchas

- Gutenberg is noticeably slower than list screens. `createPost()` clicks "Add New Post", fills "Add title", clicks `.block-editor-writing-flow` and types content with `keyboard.type`.
- Publishing is two clicks: first "Publish" opens the confirmation panel, second "Publish" (`.last()`) confirms; then expect the "Post published." notice.
- `editPost()` selects existing content with `ControlOrMeta+A` before typing the new content, then clicks "Update" and expects "Post updated.".
- `deletePost()` hovers the row first (row actions are hidden until hover), clicks "Trash", and expects "Post moved to the Trash.".
- `restorePost()` navigates to `/wp-admin/edit.php?post_status=trash` itself and expects "1 post restored from the Trash.".
- The post row is located with `getByRole('row', { name: title })` — the title must be unique in the list; the title link uses `{ name: title, exact: true }` to avoid matching "— Trash" style suffixes.
- `deletePost()` filters by search first in the specs (`searchPost()`), because the list is paginated.
- `bulkDelete()` checks each row checkbox, selects "Move to Trash" in the bulk action dropdown, and clicks "Apply" — it does not wait for a notice; the spec asserts the titles disappear.
- `isPostVisible()` exists in the Page Object but is not used by the specs (it returns a boolean; prefer web-first assertions).

## Current Coverage

| Spec | Describe block | Tests |
|---|---|---|
| `tests/e2e/posts/posts-crud.spec.ts` | `Posts` | 4 |
| `tests/e2e/posts/posts-crud.spec.ts` | `Posts abnormal cases` | 2 |

Full inventory: [test-cases.md](./test-cases.md).

## Gaps & Next Cases

- Seed posts with `createPostViaApi` and clean up with `deletePostViaApi` to make tests faster and independent of Gutenberg.
- Permanently delete from Trash; empty Trash.
- Bulk edit (change status/category) in addition to bulk delete.
- Post validation: publishing without a title; draft/schedule flows.
- Categories, tags, and filtering by them (listed in `01-website-feature.md` §3).

## Related Docs

- `project-documentations/01-website-feature.md` §3 Posts
- `project-documentations/04-utils-design.md` (API helper seeding)
- `qa-agent/docs/AGENTS.md`
