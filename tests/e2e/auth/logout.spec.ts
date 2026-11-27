import { test, expect } from '@fixtures/auth.fixture';
import { DashboardPage } from '@pages/dashboard.page';

test.describe('Logout', () => {
  test('logs out and redirects unauthenticated users to login', async ({ authenticatedPage }) => {
    const dashboardPage = new DashboardPage(authenticatedPage);

    await dashboardPage.goto();
    await expect(authenticatedPage).toHaveURL(/wp-admin/);
    await dashboardPage.waitForWidgetsLoaded();
    await dashboardPage.logout();

    await expect(authenticatedPage).toHaveURL(/wp-login\.php/);

    await dashboardPage.goto();

    await expect(authenticatedPage).toHaveURL(/wp-login\.php/);
  });

  test('does not restore the dashboard after using browser back', async ({ authenticatedPage }) => {
    const dashboardPage = new DashboardPage(authenticatedPage);

    await dashboardPage.goto();
    await dashboardPage.logout();
    await expect(authenticatedPage).toHaveURL(/wp-login\.php/);

    await authenticatedPage.goBack();

    await expect(authenticatedPage).toHaveURL(/wp-login\.php/);
  });

  test('blocks dashboard access after authentication cookies are cleared', async ({ authenticatedPage }) => {
    const dashboardPage = new DashboardPage(authenticatedPage);

    await dashboardPage.goto();
    await authenticatedPage.context().clearCookies();

    await dashboardPage.goto();

    await expect(authenticatedPage).toHaveURL(/wp-login\.php/);
  });
});
