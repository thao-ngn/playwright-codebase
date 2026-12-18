# Media — QA Agent Notes

## Scope

Media Library (`/wp-admin/upload.php`): upload validation (invalid content, unsupported format, empty file), uploading a valid image, editing alt text, deleting a file, and unauthenticated access.

## Entry Points

- Media Library grid: `/wp-admin/upload.php`
- Upload: hidden file input on the Media Library page (`input[type="file"]`)

## Page Objects & Fixtures

- `pages/media.page.ts` — `MediaPage`: `goto()`, `uploadFile(filePath)`, `editAltText(fileName, text)`, `deleteFile(fileName)`; locator accessor `uploadErrorNoticeLocator()` (`.upload-errors`).
- `tests/e2e/media/media.spec.ts` imports `@fixtures/auth.fixture`. Authenticated tests use `authenticatedPage`; the access control test uses the built-in `page`.

## Test Data & Cleanup

- Files are generated inside each test in `os.tmpdir()` with unique names (`Date.now()`), written with `fs.writeFileSync`, and removed in a `finally` block (`fs.rmSync(..., { force: true })`) — this covers negative cases where nothing was uploaded.
- The valid upload test uses an inline 1x1 px PNG written from a hex buffer (fast and deterministic), uploads it, updates alt text, then deletes the media item through the UI (`mediaPage.deleteFile(fileName)`) so no files are left in the shared library.
- `test-data/data.txt` exists but is not used by the Media specs.

## Gotchas

- The upload input is hidden — `uploadFile()` uses `setInputFiles(filePath)`; never try to click the input or handle the OS file dialog.
- `uploadFile()` waits for `.media-item.uploading` to detach (`waitFor({ state: 'detached' })`) instead of a fixed timeout; keep that wait when adding upload tests.
- Rejected uploads are asserted through `uploadErrorNoticeLocator()` (`.upload-errors`); for empty/unsupported/invalid-image files the notice appears without a server error page.
- `deleteFile()` registers `page.once('dialog', dialog => dialog.accept())` before clicking "Delete Permanently" — the confirm dialog must be accepted before the click resolves.
- The delete link lives in the grid item, so navigate back to `/wp-admin/upload.php` (`mediaPage.goto()`) before calling `deleteFile()` after editing in the attachment details view.
- The alt text assertion in the spec checks the "Alternative Text" input value after clicking "Update" while still in the attachment details view — it does not reload to verify persistence.

## Current Coverage

| Spec | Describe block | Tests |
|---|---|---|
| `tests/e2e/media/media.spec.ts` | `Media Library` | 4 |
| `tests/e2e/media/media.spec.ts` | `Media Library access control` | 1 |

Full inventory: [test-cases.md](./test-cases.md).

## Gaps & Next Cases

- Verify alt text persists after reloading the attachment details view.
- Edit caption/title/description; filter the library by file type; search media.
- Cancel the delete confirmation dialog (file must remain).
- Upload a real fixture file from `test-data/` if the library needs a stable asset.

## Related Docs

- `project-documentations/01-website-feature.md` §4 Media Library
- `qa-agent/docs/module-posts/AGENTS.md` (posts created through the media/editor flows)
- `qa-agent/docs/AGENTS.md`
