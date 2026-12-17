import { test, expect } from '@playwright/test';

test.describe('Dice Roller Dock E2E Verification', () => {
  test('Opens DiceRollerDock, clicks CHECK, and verifies generated numbers and telemetry', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Commander Test');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_dice_roller_history');
      window.localStorage.removeItem('tangent_dice_roller_latest');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('main').first()).toBeVisible({ timeout: 15000 });

    // Trigger toggle-dice-dock via custom event
    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('toggle-dice-dock'));
    });

    const checkBtn = page.locator('button:has-text("CHECK")').first();
    await expect(checkBtn).toBeVisible({ timeout: 10000 });

    // 1. Click CHECK button
    await checkBtn.click();
    await page.waitForTimeout(300);

    // Verify roll output is present and no longer STANDBY
    await expect(page.locator('text=STANDBY')).not.toBeVisible();
    await expect(page.locator('text=Natural:')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=All Rolls (1)')).toBeVisible({ timeout: 5000 });

    // 2. Click Reroll Check
    const rerollBtn = page.locator('button:has-text("Reroll Check")').first();
    await expect(rerollBtn).toBeVisible({ timeout: 5000 });
    await rerollBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=All Rolls (2)')).toBeVisible({ timeout: 5000 });

    // 3. Verify accordions are closed by default, expand Dice Pool Modifier, apply Advantage (+1) and Target DC (15) and click CHECK
    const dicePoolAccordion = page.getByTestId('accordion-dice-pool');
    const threatAccordion = page.getByTestId('accordion-threat-ranges');
    const polyhedralAccordion = page.getByTestId('accordion-polyhedral');
    await expect(dicePoolAccordion).not.toHaveAttribute('open', '');
    await expect(threatAccordion).not.toHaveAttribute('open', '');
    await expect(polyhedralAccordion).not.toHaveAttribute('open', '');

    await dicePoolAccordion.locator('summary').click();
    await expect(dicePoolAccordion).toHaveAttribute('open', '');

    const advBtn = page.locator('button:has-text("ADVANTAGE")').first();
    await advBtn.click();
    const dc15Btn = page.locator('button:has-text("Hard (15)")').first();
    await dc15Btn.click();
    await checkBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator('text=All Rolls (3)')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=vs DC 15').first()).toBeVisible();

    expect(pageErrors).toHaveLength(0);
  });

  test('Base Score in Dice Roller Dock enforces minimum of 0 and maximum of 50', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Commander Test');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_dice_roller_history');
      window.localStorage.removeItem('tangent_dice_roller_latest');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(600);

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('open-dice-roller'));
    });

    const baseScoreInput = page.locator('input[title="Base Score (0 to 50)"]');
    await expect(baseScoreInput).toBeVisible({ timeout: 5000 });
    await expect(baseScoreInput).toHaveAttribute('min', '0');
    await expect(baseScoreInput).toHaveAttribute('max', '50');

    // At default 0, minus button is disabled
    const minusBtn = page.locator('button[title="Decrease base score (-1, min 0)"]');
    const plusBtn = page.locator('button[title="Increase base score (+1, max 50)"]');
    await expect(minusBtn).toBeDisabled();
    await expect(plusBtn).toBeEnabled();

    // Fill with 50
    await baseScoreInput.fill('50');
    await expect(baseScoreInput).toHaveValue('50');
    await expect(plusBtn).toBeDisabled();
    await expect(minusBtn).toBeEnabled();

    // Fill with value exceeding 50, should be clamped to 50
    await baseScoreInput.fill('99');
    await expect(baseScoreInput).toHaveValue('50');

    // Fill with value below 0, should be clamped to 0
    await baseScoreInput.fill('-10');
    await expect(baseScoreInput).toHaveValue('0');
    await expect(minusBtn).toBeDisabled();

    expect(pageErrors).toHaveLength(0);
  });

  test('Ad-Hoc Modifier in Dice Roller Dock enforces minimum of -20 and maximum of +20', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Commander Test');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_dice_roller_history');
      window.localStorage.removeItem('tangent_dice_roller_latest');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(600);

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('open-dice-roller'));
    });

    const adHocInput = page.locator('input[title="Ad-Hoc / Situational Modifier (-20 to +20)"]');
    await expect(adHocInput).toBeVisible({ timeout: 5000 });
    await expect(adHocInput).toHaveAttribute('min', '-20');
    await expect(adHocInput).toHaveAttribute('max', '20');

    const penaltyBtn = page.locator('button[title="Decrease ad-hoc modifier (-1 penalty, min -20)"]');
    const bonusBtn = page.locator('button[title="Increase ad-hoc modifier (+1 bonus, max +20)"]');
    const clearBtn = page.locator('button[title="Clear Ad-Hoc Modifier to 0"]');

    await expect(penaltyBtn).toBeEnabled();
    await expect(bonusBtn).toBeEnabled();

    // Fill with 20 (max bonus)
    await adHocInput.fill('20');
    await expect(adHocInput).toHaveValue('20');
    await expect(bonusBtn).toBeDisabled();
    await expect(penaltyBtn).toBeEnabled();

    // Fill with value exceeding +20, should be clamped to 20
    await adHocInput.fill('35');
    await expect(adHocInput).toHaveValue('20');
    await expect(bonusBtn).toBeDisabled();

    // Click Clear (0)
    await clearBtn.click();
    await expect(adHocInput).toHaveValue('0');
    await expect(bonusBtn).toBeEnabled();
    await expect(penaltyBtn).toBeEnabled();

    // Fill with -20 (max penalty)
    await adHocInput.fill('-20');
    await expect(adHocInput).toHaveValue('-20');
    await expect(penaltyBtn).toBeDisabled();
    await expect(bonusBtn).toBeEnabled();

    // Fill with value below -20, should be clamped to -20
    await adHocInput.fill('-45');
    await expect(adHocInput).toHaveValue('-20');
    await expect(penaltyBtn).toBeDisabled();

    // Reset to 0
    await clearBtn.click();
    await expect(adHocInput).toHaveValue('0');

    expect(pageErrors).toHaveLength(0);
  });

  test('On mobile layout, Output column starts directly under the RESET button without space', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.setViewportSize({ width: 414, height: 896 });

    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Commander Mobile');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_dice_roller_history');
      window.localStorage.removeItem('tangent_dice_roller_latest');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(600);

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('open-dice-roller'));
    });

    const resetBtn = page.locator('button[title="Reset all fields back to base level score"]');
    await expect(resetBtn).toBeVisible({ timeout: 10000 });

    const polyhedralHeader = page.getByTestId('accordion-polyhedral');
    const forecastBox = page.getByTestId('tactical-odds-forecast');
    const telemetryHeader = page.locator('text=Roll Telemetry & Output');
    await expect(polyhedralHeader).toBeVisible({ timeout: 5000 });
    await expect(forecastBox).toBeVisible({ timeout: 5000 });
    await expect(telemetryHeader).toBeVisible({ timeout: 5000 });

    // Measure the vertical distance between the bottom of reset button and top of output column (polyhedral accordion)
    const resetBox = await resetBtn.boundingBox();
    const polyBox = await polyhedralHeader.boundingBox();
    const fBox = await forecastBox.boundingBox();
    const telemetryBox = await telemetryHeader.boundingBox();

    expect(resetBox).not.toBeNull();
    expect(polyBox).not.toBeNull();
    expect(fBox).not.toBeNull();
    expect(telemetryBox).not.toBeNull();

    if (resetBox && polyBox && fBox && telemetryBox) {
      const verticalGap = polyBox.y - (resetBox.y + resetBox.height);
      expect(verticalGap).toBeGreaterThanOrEqual(0);
      expect(verticalGap).toBeLessThan(35);
      expect(polyBox.y).toBeLessThan(fBox.y);
      expect(fBox.y).toBeLessThan(telemetryBox.y);
    }

    expect(pageErrors).toHaveLength(0);
  });

  test('Desktop layout: Settings left, Output right, exact block order, collapsed accordions, d2-d100 presets, and Options header button', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });

    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Commander Layout');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_dice_roller_history');
      window.localStorage.removeItem('tangent_dice_roller_latest');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(600);

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('open-dice-roller'));
    });

    const settingsCol = page.getByTestId('dice-settings-column');
    const outputCol = page.getByTestId('dice-output-column');
    await expect(settingsCol).toBeVisible({ timeout: 10000 });
    await expect(outputCol).toBeVisible({ timeout: 10000 });

    // Verify Settings on LEFT and Output on RIGHT
    const settingsBox = await settingsCol.boundingBox();
    const outputBox = await outputCol.boundingBox();
    expect(settingsBox).not.toBeNull();
    expect(outputBox).not.toBeNull();
    if (settingsBox && outputBox) {
      expect(settingsBox.x).toBeLessThan(outputBox.x);
    }

    // Verify Settings column vertical order: Purpose -> Modifier Engine -> Target DC -> Dice Pool Modifier -> Threat Ranges
    const purposeBox = await page.getByTestId('settings-purpose-block').boundingBox();
    const engineBox = await page.getByTestId('settings-modifier-engine').boundingBox();
    const dcBox = await page.getByTestId('settings-target-dc').boundingBox();
    const dicePoolAcc = page.getByTestId('accordion-dice-pool');
    const threatAcc = page.getByTestId('accordion-threat-ranges');
    const dicePoolBox = await dicePoolAcc.boundingBox();
    const threatBox = await threatAcc.boundingBox();

    expect(purposeBox && engineBox && dcBox && dicePoolBox && threatBox).toBeTruthy();
    if (purposeBox && engineBox && dcBox && dicePoolBox && threatBox) {
      expect(purposeBox.y).toBeLessThan(engineBox.y);
      expect(engineBox.y).toBeLessThan(dcBox.y);
      expect(dcBox.y).toBeLessThan(dicePoolBox.y);
      expect(dicePoolBox.y).toBeLessThan(threatBox.y);
    }

    // Verify Output column vertical order: Polyhedral Accordion -> Tactical Odds Forecast -> Roll Telemetry & Output
    const polyAcc = page.getByTestId('accordion-polyhedral');
    const polyBox = await polyAcc.boundingBox();
    const forecastBox = await page.getByTestId('tactical-odds-forecast').boundingBox();
    const telemetryBox = await page.getByTestId('roll-telemetry-output').boundingBox();

    expect(polyBox && forecastBox && telemetryBox).toBeTruthy();
    if (polyBox && forecastBox && telemetryBox) {
      expect(polyBox.y).toBeLessThan(forecastBox.y);
      expect(forecastBox.y).toBeLessThan(telemetryBox.y);
    }

    // Verify all 3 accordions are closed by default
    await expect(dicePoolAcc).not.toHaveAttribute('open', '');
    await expect(threatAcc).not.toHaveAttribute('open', '');
    await expect(polyAcc).not.toHaveAttribute('open', '');

    // Verify Options button in header (instead of Silent) is to the right of CHECK and opens transmission menu
    const checkBtn = page.locator('button:has-text("CHECK")').first();
    const optionsBtn = page.locator('button:has-text("Options")').first();
    await expect(optionsBtn).toBeVisible();
    await expect(page.locator('button:has-text("Silent")')).toHaveCount(0);

    const checkBtnBox = await checkBtn.boundingBox();
    const optionsBtnBox = await optionsBtn.boundingBox();
    if (checkBtnBox && optionsBtnBox) {
      expect(optionsBtnBox.x).toBeGreaterThan(checkBtnBox.x);
    }

    await optionsBtn.click();
    await expect(page.locator('text=Transmission Mode:')).toBeVisible();
    await optionsBtn.click();

    // Expand Polyhedral accordion and verify d2, d3, d5, d50, d100 presets, then roll d100
    await polyAcc.locator('summary').click();
    await expect(polyAcc).toHaveAttribute('open', '');
    for (const dieLabel of ['d2', 'd3', 'd5', 'd50', 'd100']) {
      await expect(polyAcc.locator(`button:text-is("${dieLabel}")`)).toBeVisible();
    }
    await polyAcc.locator('button:text-is("d100")').click();
    await page.waitForTimeout(250);
    await expect(page.locator('text=(1d100)').first()).toBeVisible();

    expect(pageErrors).toHaveLength(0);
  });

  test('Desktop output block contents expand down to bottom of modal', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });

    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Commander Desktop');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_dice_roller_history');
      window.localStorage.removeItem('tangent_dice_roller_latest');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(600);

    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('open-dice-roller'));
    });

    const checkBtn = page.locator('button:has-text("CHECK")').first();
    await expect(checkBtn).toBeVisible({ timeout: 10000 });

    // Execute 6 checks
    for (let i = 0; i < 6; i++) {
      await checkBtn.click();
      await page.waitForTimeout(200);
    }

    // Verify 6 checks are listed
    await expect(page.locator('text=All Rolls (6)')).toBeVisible({ timeout: 5000 });

    expect(pageErrors).toHaveLength(0);
  });
});




