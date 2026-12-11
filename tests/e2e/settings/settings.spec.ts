import { test, expect } from '@fixtures/auth.fixture';
import { test as unauthenticatedTest } from '@playwright/test';
import { SettingsPage } from '@pages/settings.page';

test.describe('Settings', () => {
  test.afterEach(async ({ authenticatedPage }) => {
    const settingsPage = new SettingsPage(authenticatedPage);
    await settingsPage.gotoPermalinks();
    await settingsPage.resetToDefault();
  });

  test('changes the permalink structure to Post name', async ({ authenticatedPage }) => {
    const settingsPage = new SettingsPage(authenticatedPage);

    await settingsPage.gotoPermalinks();
    await settingsPage.updatePermalink('Post name');

    await expect(authenticatedPage).toHaveURL(/options-permalink\.php/);
  });

  test('changes the permalink structure to Day and name', async ({ authenticatedPage }) => {
    const settingsPage = new SettingsPage(authenticatedPage);

    await settingsPage.gotoPermalinks();
    await settingsPage.updatePermalink('Day and name');

    await expect(authenticatedPage).toHaveURL(/options-permalink\.php/);
  });

  test('changes the permalink structure to a custom format', async ({ authenticatedPage }) => {
    const settingsPage = new SettingsPage(authenticatedPage);

    await settingsPage.gotoPermalinks();
    await settingsPage.updatePermalink('/archive/%postname%/');

    await settingsPage.expectCustomStructureValue('/archive/%postname%/');
  });
  test('removes invalid characters from a custom permalink structure', async ({ authenticatedPage }) => {
    const settingsPage = new SettingsPage(authenticatedPage);

    await settingsPage.gotoPermalinks();
    await settingsPage.updatePermalink('/%postname%!/');

    await settingsPage.expectCustomStructureValue('/%postname%/');
  });

  test('preserves an empty custom permalink structure when the value is cleared', async ({ authenticatedPage }) => {
    const settingsPage = new SettingsPage(authenticatedPage);

    await settingsPage.gotoPermalinks();
    await settingsPage.attemptUpdatePermalink('');

    await settingsPage.expectCustomStructureValue('');
    await expect(authenticatedPage).toHaveURL(/options-permalink\.php/);
  });
});

test.describe('Settings abnormal cases', () => {
  unauthenticatedTest('redirects unauthenticated users to login when opening Permalinks', async ({ page }) => {
    const settingsPage = new SettingsPage(page);

    await settingsPage.gotoPermalinks();

    await expect(page).toHaveURL(/wp-login\.php/);
  });
});
