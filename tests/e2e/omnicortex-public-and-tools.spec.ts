import { test, expect } from '@playwright/test';

const filterFatalConsoleErrors = (errors: string[]) =>
  errors.filter(
    (err) =>
      !err.includes('favicon') &&
      !err.includes('Failed to load resource') &&
      !err.includes('Could not reach Cloud Firestore backend') &&
      !err.includes('Firestore') &&
      !err.includes('FirebaseError') &&
      !err.includes('ERR_CONNECTION_REFUSED')
  );

test.describe('OmniCortex Public Read-Only & Tools Cluster E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Guest Reader');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('terran_net_guest_dismissed', 'true');
      window.localStorage.setItem('audioMuted', 'true');
    });
  });

  test('1. Public Read-Only /dbm allows browsing without login and blocks mutation controls', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/dbm?cat=weaponry');
    await page.waitForLoadState('domcontentloaded');

    const main = page.locator('main').first();
    await expect(main).toBeVisible();
    await expect(main.getByText(/WEAPONRY/i).first()).toBeVisible({ timeout: 15000 });

    // Mutation controls must remain hidden/absent for unauthenticated visitors
    await expect(page.getByRole('button', { name: /NEW ENTRY|ADD ENTRY|CREATE ENTRY/i })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Delete Entry|Architect Dev Fields/i })).toHaveCount(0);

    // Explicitly passing mode=studio must NOT unlock Studio save/delete write UI without login
    await page.goto('/dbm?cat=weaponry&mode=studio');
    await page.waitForLoadState('domcontentloaded');
    await expect(main).toBeVisible();
    await expect(main.getByText(/WEAPONRY/i).first()).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: /NEW ENTRY|Save Entry|Save Changes|Delete Entry/i })).toHaveCount(0);

    // Explicitly passing view=private must NOT expose private/admin edit controls
    await page.goto('/dbm?cat=weaponry&view=private');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.getByRole('button', { name: /NEW ENTRY|Save Entry|Delete Entry/i })).toHaveCount(0);

    expect(pageErrors).toHaveLength(0);
    expect(filterFatalConsoleErrors(consoleErrors)).toHaveLength(0);
  });

  test('2. Tools cluster renders Economatrix, Technology, and Scaling dashboards cleanly', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // Verify Tools cluster is present in /dbm navigation
    await page.goto('/dbm');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.getByText(/TOOLS|Matrix Tools/i).first()).toBeVisible({ timeout: 15000 });

    // Economatrix Suite
    await page.goto('/dbm?cat=tool_economatrix');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.getByText(/Economatrix Reference & Simulation Suite/i).first()).toBeVisible({ timeout: 15000 });

    // Technology Codex & Profiler
    await page.goto('/dbm?cat=tool_technology');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.getByText(/Technology Codex & Profiler/i).first()).toBeVisible({ timeout: 15000 });

    // Scaling Matrix Suite
    await page.goto('/dbm?cat=tool_scaling');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.getByText(/SCALING MATRIX SUITE/i).first()).toBeVisible({ timeout: 15000 });

    expect(pageErrors).toHaveLength(0);
  });

  test('3. Legacy /codex deep-links redirect cleanly to canonical /dbm routes', async ({ page }) => {
    await page.goto('/codex?tool=economatrix');
    await expect(page).toHaveURL(/\/dbm\?.*cat=tool_economatrix/);

    await page.goto('/codex?matrix=planetary');
    await expect(page).toHaveURL(/\/dbm\?.*cat=planetary_design/);

    await page.goto('/codex?matrix=species-traits');
    await expect(page).toHaveURL(/\/dbm\?.*cat=trait/);
  });
});
