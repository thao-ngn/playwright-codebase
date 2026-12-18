# Media — Test Cases

> Source of truth for automation: the spec files listed under `Spec`. Update this table in the same change as the spec.

| ID | Title | Type | Priority | Automated | Spec | Test title |
|---|---|---|---|---|---|---|
| `MEDIA-TC-01` | Rejects a file with an image extension but invalid image content | Negative | P1 | Yes | `tests/e2e/media/media.spec.ts` | `rejects a file with an image extension but invalid image content` |
| `MEDIA-TC-02` | Rejects uploading a file with an unsupported format (`.exe`) | Negative | P1 | Yes | `tests/e2e/media/media.spec.ts` | `rejects uploading a file with an unsupported format` |
| `MEDIA-TC-03` | Rejects uploading an empty file | Negative | P1 | Yes | `tests/e2e/media/media.spec.ts` | `rejects uploading an empty file` |
| `MEDIA-TC-04` | Uploads a valid PNG and edits its alt text | Positive | P0 | Yes | `tests/e2e/media/media.spec.ts` | `uploads a file and edits its alt text` |
| `MEDIA-TC-05` | Unauthenticated users are redirected to login when opening the Media Library | Access control | P0 | Yes | `tests/e2e/media/media.spec.ts` | `redirects unauthenticated users to login when opening the Media Library` |

## Not Automated Yet

| Suggested ID | Title | Type | Priority | Automated | Notes |
|---|---|---|---|---|---|
| `MEDIA-TC-06` | Alt text persists after reloading the attachment details view | Positive | P2 | Planned | Reload `post.php?post=<id>&action=edit` or reopen the item |
| `MEDIA-TC-07` | Cancelling the delete confirmation keeps the file in the library | Negative | P2 | Planned | Dismiss dialog instead of accepting |
| `MEDIA-TC-08` | Filters the Media Library by file type | UI | P3 | Planned | Uses the "All media items" / type dropdowns |
