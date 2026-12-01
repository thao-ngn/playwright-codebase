import { test, expect } from '@fixtures/auth.fixture';
import { test as unauthenticatedTest } from '@playwright/test';
import { PostsPage } from '@pages/posts.page';
import { randomPostTitle, randomUsername } from '@utils/data-generator';

test.describe('Posts', () => {
  test('creates, searches for, and deletes a post', async ({ authenticatedPage }) => {
    const postsPage = new PostsPage(authenticatedPage);
    const title = randomPostTitle();

    await postsPage.goto();
    await postsPage.createPost(title, 'Automatically generated test content.');

    await postsPage.goto();
    await postsPage.searchPost(title);
    await expect(postsPage.postTitleLocator(title)).toBeVisible();

    await postsPage.deletePost(title);
    await expect(postsPage.postTitleLocator(title)).not.toBeVisible();
  });

  test('edits a post title and content', async ({ authenticatedPage }) => {
    const postsPage = new PostsPage(authenticatedPage);
    const title = randomPostTitle();
    const updatedTitle = `${title} Updated`;

    await postsPage.goto();
    await postsPage.createPost(title, 'Original test content.');

    await postsPage.goto();
    await postsPage.searchPost(title);
    await postsPage.editPost(title, updatedTitle, 'Updated test content.');

    await postsPage.goto();
    await postsPage.searchPost(updatedTitle);
    await expect(postsPage.postTitleLocator(updatedTitle)).toBeVisible();

    await postsPage.deletePost(updatedTitle);
  });

  test('moves a post to Trash and restores it', async ({ authenticatedPage }) => {
    const postsPage = new PostsPage(authenticatedPage);
    const title = randomPostTitle();

    await postsPage.goto();
    await postsPage.createPost(title, 'Restore test content.');

    await postsPage.goto();
    await postsPage.searchPost(title);
    await postsPage.deletePost(title);
    await postsPage.restorePost(title);

    await postsPage.goto();
    await postsPage.searchPost(title);
    await expect(postsPage.postTitleLocator(title)).toBeVisible();

    await postsPage.deletePost(title);
  });

  test('bulk deletes multiple posts', async ({ authenticatedPage }) => {
    const postsPage = new PostsPage(authenticatedPage);
    const titles = [randomPostTitle(), randomPostTitle()];

    for (const title of titles) {
      await postsPage.goto();
      await postsPage.createPost(title, 'Bulk delete test content.');
    }

    await postsPage.goto();
    await postsPage.bulkDelete(titles);

    for (const title of titles) {
      await expect(postsPage.postTitleLocator(title)).not.toBeVisible();
    }
  });
});

test.describe('Posts abnormal cases', () => {
  test('shows an empty state when a search has no matching posts', async ({ authenticatedPage }) => {
    const postsPage = new PostsPage(authenticatedPage);
    const missingTitle = `${randomPostTitle()} ${randomUsername()}`;

    await postsPage.goto();
    await postsPage.searchPost(missingTitle);

    await expect(postsPage.noPostsFoundMessageLocator()).toBeVisible();
  });

  unauthenticatedTest('redirects unauthenticated users to login when opening the Posts list', async ({ page }) => {
    const postsPage = new PostsPage(page);

    await postsPage.goto();

    await expect(page).toHaveURL(/wp-login\.php/);
  });
});
