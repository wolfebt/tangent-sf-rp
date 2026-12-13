import { test, expect, Page } from '@playwright/test';

interface BannerSeed {
  top?: Record<string, unknown> | null;
  bottom?: Record<string, unknown> | null;
}

async function seedBanner(page: Page, { top, bottom }: BannerSeed) {
  await page.addInitScript(
    ({ topCfg, bottomCfg }) => {
      const now = Date.now() + 60000;
      if (topCfg) {
        window.localStorage.setItem(
          'tangent_home_banner',
          JSON.stringify({ ...topCfg, _localUpdatedAt: now })
        );
      } else if (topCfg === null) {
        window.localStorage.removeItem('tangent_home_banner');
      }

      if (bottomCfg) {
        window.localStorage.setItem(
          'tangent_home_bottom_banner',
          JSON.stringify({ ...bottomCfg, _localUpdatedAt: now })
        );
      } else if (bottomCfg === null) {
        window.localStorage.removeItem('tangent_home_bottom_banner');
      }
    },
    { topCfg: top, bottomCfg: bottom }
  );
}

test.describe('Home Marquee Display & Admin Security Guard Suite', () => {
  test.setTimeout(60000);

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('userHandle', 'Architect Prime');
      window.localStorage.setItem('hasDismissedWelcome', 'true');
      window.localStorage.setItem('terran_net_guest_dismissed', 'true');
      window.localStorage.setItem('audioMuted', 'true');
      window.localStorage.removeItem('tangent_home_banner');
      window.localStorage.removeItem('tangent_home_bottom_banner');
    });
  });

  test('1. Production Build Security Guard: UserSettingsModal hides Admin Marquees tab from localStorage override spoofing', async ({
    page
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('omnicortex_admin_override', 'true');
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const settingsButton = page
      .locator('button[title*="Settings"], button:has-text("OPERATOR"), button:has-text("Architect")')
      .first();
    await expect(settingsButton).toBeVisible({ timeout: 10000 });
    await settingsButton.click();

    const dialog = page.locator('[role="dialog"]').first();
    await expect(dialog).toBeVisible({ timeout: 5000 });

    // Security hardening (585ce55e): localStorage admin override must NEVER grant Admin Marquees access in production builds
    await expect(dialog.locator('button:has-text("Marquees")')).toHaveCount(0);
    await expect(dialog.getByText(/Local Operator Mode/i).first()).toBeVisible({ timeout: 5000 });
  });

  test('2. Scrolling Mode + Ruby Color Theme renders without in-marquee controls', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'TACTICAL BROADCAST',
        colorTheme: 'ruby',
        mode: 'scrolling',
        speed: 'normal',
        showBackground: true,
        textBlock: 'TEST AUTOMATED ALERT TRANSMISSION // SECTOR 9 NOMINAL',
        lines: ['TEST AUTOMATED ALERT TRANSMISSION // SECTOR 9 NOMINAL']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const topMarquee = page.locator('[data-marquee-position="top"]');
    await expect(topMarquee).toBeVisible({ timeout: 10000 });
    await expect(topMarquee.getByText('TEST AUTOMATED ALERT TRANSMISSION // SECTOR 9 NOMINAL').first()).toBeVisible({
      timeout: 10000
    });
    await expect(topMarquee.locator('.animate-marquee-scifi').first()).toBeVisible();

    // Verify STRICT RULE: Never show buttons or controls in the marquee banner
    await expect(
      page.locator('button[title*="Configure Broadcast Marquee"], button:has-text("CONFIGURE MARQUEE")')
    ).toHaveCount(0);
  });

  test('3. Multi-Line Transmission Persists Across Reload Without In-Marquee Controls', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'CRITICAL ALERT',
        colorTheme: 'cyan',
        mode: 'ticker',
        tickerSpeed: 5,
        showBackground: true,
        textBlock:
          'INCURSION DETECTED IN SECTOR 7 // LOCKDOWN ACTIVE\nCOMBAT AIR PATROL DISPATCHED // READY LOADOUTS',
        lines: [
          'INCURSION DETECTED IN SECTOR 7 // LOCKDOWN ACTIVE',
          'COMBAT AIR PATROL DISPATCHED // READY LOADOUTS'
        ]
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const topMarquee = page.locator('[data-marquee-position="top"]');
    await expect(topMarquee.getByText(/INCURSION DETECTED IN SECTOR 7/i).first()).toBeVisible({ timeout: 12000 });
    await expect(page.locator('button[title*="Configure Broadcast Marquee"]')).toHaveCount(0);

    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(topMarquee.getByText(/INCURSION DETECTED IN SECTOR 7/i).first()).toBeVisible({ timeout: 12000 });
    await expect(page.locator('button[title*="Configure Broadcast Marquee"]')).toHaveCount(0);
  });

  test('4. Disabled Top and Bottom Banners Hide Completely With Zero Fallback Buttons or Pills', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: false,
        textBlock: 'HIDDEN TOP'
      },
      bottom: {
        enabled: false,
        textBlock: 'HIDDEN BOTTOM'
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('main').first()).toBeVisible({ timeout: 10000 });

    await expect(page.locator('[data-marquee-position="top"]')).toHaveCount(0);
    await expect(page.locator('[data-marquee-position="bottom"]')).toHaveCount(0);
    await expect(page.locator('button:has-text("BROADCAST OFFLINE")')).toHaveCount(0);
    await expect(page.locator('button:has-text("CONFIGURE MARQUEE")')).toHaveCount(0);
    await expect(page.locator('button[title*="Configure Home Broadcast Banner"]')).toHaveCount(0);
  });

  test('5. Ticker Right Justification and Static Fade & Glow Dynamics Persist Across Reload', async ({ page }) => {
    // Part A: Ticker Right Justified
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'TACTICAL BROADCAST',
        colorTheme: 'cyan',
        mode: 'ticker',
        tickerSpeed: 5,
        tickerAlignment: 'right',
        showBackground: true,
        textBlock: 'RIGHT JUSTIFIED TICKER TRANSMISSION',
        lines: ['RIGHT JUSTIFIED TICKER TRANSMISSION']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const rightAlignedBanner = page.locator('[data-marquee-position="top"] .items-end.text-right').first();
    await expect(rightAlignedBanner).toBeVisible({ timeout: 8000 });

    // Part B: Static mode with Breathing Pulse fade & Intense Bloom glow
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'TACTICAL BROADCAST',
        colorTheme: 'cyan',
        mode: 'static',
        staticFade: 'pulse',
        staticGlow: 'bloom',
        showBackground: true,
        textBlock: 'STATIC PULSE & BLOOM TRANSMISSION',
        lines: ['STATIC PULSE & BLOOM TRANSMISSION']
      }
    });

    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.animate-static-fade-pulse').first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.static-glow-bloom').first()).toBeVisible({ timeout: 10000 });
  });

  test('6. No Category Icon (none) Renders Zero SVGs Inside Badge Container and Persists', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'NO ICON BROADCAST',
        icon: 'none',
        colorTheme: 'cyan',
        mode: 'static',
        showBackground: true,
        textBlock: 'TRANSMISSION WITHOUT BADGE ICON',
        lines: ['TRANSMISSION WITHOUT BADGE ICON']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const badgeContainer = page
      .locator('[data-marquee-position="top"] .whitespace-nowrap')
      .locator('xpath=ancestor::*[contains(@class, "tracking-wider")][1]');
    await expect(badgeContainer.first()).toBeVisible({ timeout: 8000 });
    await expect(badgeContainer.first().locator('svg')).toHaveCount(0);

    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(badgeContainer.first().locator('svg')).toHaveCount(0);
  });

  test('7. Silver Color Theme With Black Shadow Applies Shadow Classes and Persists', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'QUICKSILVER ALERT',
        icon: 'Radio',
        colorTheme: 'silver',
        mode: 'static',
        showBackground: true,
        textBlock: 'SILVER BLACK SHADOW TELEMETRY SIGNAL',
        lines: ['SILVER BLACK SHADOW TELEMETRY SIGNAL']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('.silver-black-text-shadow').first()).toBeVisible({ timeout: 8000 });
    await expect(page.locator('.silver-black-box-shadow').first()).toBeVisible({ timeout: 8000 });

    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('.silver-black-text-shadow').first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.silver-black-box-shadow').first()).toBeVisible({ timeout: 10000 });
  });

  test('8. Clean Text Only (No Frame, Pulsing Dots, or Gel Background) vs Cyber-Gel Frame', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'TACTICAL BROADCAST',
        colorTheme: 'cyan',
        mode: 'static',
        showBackground: false,
        textBlock: 'CLEAN TEXT ONLY MARQUEE',
        lines: ['CLEAN TEXT ONLY MARQUEE']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const topMarquee = page.locator('[data-marquee-position="top"]');
    const bannerContainer = topMarquee.locator('.max-w-6xl, .max-w-7xl').first();
    await expect(bannerContainer).toBeVisible({ timeout: 8000 });
    await expect(bannerContainer.locator('.animate-ping')).toHaveCount(0);
    await expect(bannerContainer).toHaveClass(/bg-transparent/);
    await expect(topMarquee.getByText('CLEAN TEXT ONLY MARQUEE')).toBeVisible();

    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(bannerContainer.locator('.animate-ping')).toHaveCount(0);
    await expect(bannerContainer).toHaveClass(/bg-transparent/);

    // Switch live config back to Cyber-Gel Frame
    await page.evaluate(() => {
      const current = JSON.parse(window.localStorage.getItem('tangent_home_banner') || '{}');
      const next = { ...current, showBackground: true, _localUpdatedAt: Date.now() + 120000 };
      window.localStorage.setItem('tangent_home_banner', JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('tangent-banner-updated', { detail: next }));
    });

    await expect(bannerContainer.locator('.animate-ping').first()).toBeVisible({ timeout: 8000 });
  });

  test('9. Independent Top and Bottom Marquees Render Separately, Persist, and Disable Independently', async ({
    page
  }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'ORBITAL ALERT',
        colorTheme: 'amethyst',
        mode: 'static',
        showBackground: true,
        textBlock: 'TOP BROADCAST // ORBITAL STATION ALPHA ACTIVE',
        lines: ['TOP BROADCAST // ORBITAL STATION ALPHA ACTIVE']
      },
      bottom: {
        enabled: true,
        badge: 'SUB-SURFACE LOG',
        colorTheme: 'silver',
        mode: 'static',
        showBackground: false,
        textBlock: 'BOTTOM TELEMETRY // SUB-SURFACE CONDUIT MATRIX',
        lines: ['BOTTOM TELEMETRY // SUB-SURFACE CONDUIT MATRIX']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const topMarquee = page.locator('[data-marquee-position="top"]');
    const bottomMarquee = page.locator('[data-marquee-position="bottom"]');

    await expect(topMarquee).toBeVisible({ timeout: 8000 });
    await expect(bottomMarquee).toBeVisible({ timeout: 8000 });
    await expect(topMarquee.getByText(/TOP BROADCAST \/\/ ORBITAL STATION ALPHA ACTIVE/i)).toBeVisible();
    await expect(topMarquee.locator('.animate-ping').first()).toBeVisible();

    await expect(bottomMarquee.getByText(/BOTTOM TELEMETRY \/\/ SUB-SURFACE CONDUIT MATRIX/i)).toBeVisible();
    await expect(bottomMarquee.locator('.silver-black-text-shadow').first()).toBeVisible();
    await expect(bottomMarquee.locator('.animate-ping')).toHaveCount(0);
    await expect(bottomMarquee.locator('.max-w-6xl, .max-w-7xl').first()).toHaveClass(/bg-transparent/);

    // Reload to verify independent persistence
    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(topMarquee.getByText(/TOP BROADCAST \/\/ ORBITAL STATION ALPHA ACTIVE/i)).toBeVisible({
      timeout: 10000
    });
    await expect(bottomMarquee.getByText(/BOTTOM TELEMETRY \/\/ SUB-SURFACE CONDUIT MATRIX/i)).toBeVisible({
      timeout: 10000
    });

    // Disable Bottom Marquee independently while Top stays active
    await page.evaluate(() => {
      const currentBottom = JSON.parse(window.localStorage.getItem('tangent_home_bottom_banner') || '{}');
      const nextBottom = { ...currentBottom, enabled: false, _localUpdatedAt: Date.now() + 120000 };
      window.localStorage.setItem('tangent_home_bottom_banner', JSON.stringify(nextBottom));
      window.dispatchEvent(new CustomEvent('tangent-bottom-banner-updated', { detail: nextBottom }));
    });

    await expect(topMarquee.getByText(/TOP BROADCAST \/\/ ORBITAL STATION ALPHA ACTIVE/i)).toBeVisible();
    await expect(bottomMarquee).toHaveCount(0);
  });

  test('10. Multi-Line Top-Down vs Bottom-Up Anchored Expansion Preserves Outer Anchor Edges', async ({ page }) => {
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: 'TACTICAL BROADCAST',
        colorTheme: 'cyan',
        mode: 'static',
        showBackground: true,
        textBlock: 'TOP LINE 1 ANCHOR',
        lines: ['TOP LINE 1 ANCHOR']
      },
      bottom: {
        enabled: true,
        badge: 'SYSTEM TELEMETRY',
        colorTheme: 'emerald',
        mode: 'static',
        showBackground: true,
        textBlock: 'BOTTOM LINE 1 ANCHOR',
        lines: ['BOTTOM LINE 1 ANCHOR']
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const topMarquee = page.locator('[data-marquee-position="top"]');
    const bottomMarquee = page.locator('[data-marquee-position="bottom"]');
    await expect(topMarquee).toBeVisible({ timeout: 8000 });
    await expect(bottomMarquee).toBeVisible({ timeout: 8000 });
    await expect(topMarquee).toHaveAttribute('data-marquee-anchor', 'top-down');
    await expect(bottomMarquee).toHaveAttribute('data-marquee-anchor', 'bottom-up');

    const topBox1 = await topMarquee.boundingBox();
    const bottomBox1 = await bottomMarquee.boundingBox();
    expect(topBox1).not.toBeNull();
    expect(bottomBox1).not.toBeNull();

    // Expand both Top and Bottom Marquees to 4 lines
    await page.evaluate(() => {
      const now = Date.now() + 120000;
      const topLines = ['TOP LINE 1 ANCHOR', 'TOP LINE 2 EXPANDING', 'TOP LINE 3 EXPANDING', 'TOP LINE 4 EXPANDING'];
      const topCurrent = JSON.parse(window.localStorage.getItem('tangent_home_banner') || '{}');
      const topNext = { ...topCurrent, lines: topLines, textBlock: topLines.join('\n'), _localUpdatedAt: now };
      window.localStorage.setItem('tangent_home_banner', JSON.stringify(topNext));
      window.dispatchEvent(new CustomEvent('tangent-banner-updated', { detail: topNext }));

      const botLines = [
        'BOTTOM LINE 1 ANCHOR',
        'BOTTOM LINE 2 EXPANDING',
        'BOTTOM LINE 3 EXPANDING',
        'BOTTOM LINE 4 EXPANDING'
      ];
      const botCurrent = JSON.parse(window.localStorage.getItem('tangent_home_bottom_banner') || '{}');
      const botNext = { ...botCurrent, lines: botLines, textBlock: botLines.join('\n'), _localUpdatedAt: now };
      window.localStorage.setItem('tangent_home_bottom_banner', JSON.stringify(botNext));
      window.dispatchEvent(new CustomEvent('tangent-bottom-banner-updated', { detail: botNext }));
    });

    await expect(topMarquee).toHaveAttribute('data-marquee-lines', '4');
    await expect(bottomMarquee).toHaveAttribute('data-marquee-lines', '4');
    await expect(topMarquee.getByText('TOP LINE 4 EXPANDING')).toBeVisible();
    await expect(bottomMarquee.getByText('BOTTOM LINE 4 EXPANDING')).toBeVisible();

    const topBox4 = await topMarquee.boundingBox();
    const bottomBox4 = await bottomMarquee.boundingBox();
    expect(topBox4).not.toBeNull();
    expect(bottomBox4).not.toBeNull();

    // Top marquee is top-anchored (top Y remains fixed) and expands DOWNWARD
    expect(Math.abs(topBox4!.y - topBox1!.y)).toBeLessThanOrEqual(2);
    expect(topBox4!.height).toBeGreaterThan(topBox1!.height + 20);
    expect(topBox4!.y + topBox4!.height).toBeGreaterThan(topBox1!.y + topBox1!.height + 20);

    // Bottom marquee is bottom-anchored (bottom Y remains fixed) and expands UPWARD
    const bottomEdge1 = bottomBox1!.y + bottomBox1!.height;
    const bottomEdge4 = bottomBox4!.y + bottomBox4!.height;
    expect(Math.abs(bottomEdge4 - bottomEdge1)).toBeLessThanOrEqual(2);
    expect(bottomBox4!.height).toBeGreaterThan(bottomBox1!.height + 20);
    expect(bottomBox4!.y).toBeLessThan(bottomBox1!.y - 20);
  });

  test('11. Verify Long Paragraph Lines in Ticker Mode Wrap Across Multiple Lines Without Truncation', async ({
    page
  }) => {
    const longParagraph =
      'The TANGENT Science Fantasy Role Playing Engine is an integrated tabletop roleplaying ruleset and full-stack Virtual Tabletop (VTT), character creation, and narrative authoring platform built for science-fantasy campaigns.';
    await seedBanner(page, {
      top: {
        enabled: true,
        badge: ' ',
        icon: 'none',
        colorTheme: 'cyan',
        mode: 'ticker',
        tickerSpeed: 2,
        tickerAlignment: 'left',
        showBackground: true,
        textBlock: `WELCOME TO TANGENT SCIENCE FANTASY ROLE PLAYING ENGINE\n${longParagraph}`,
        lines: ['WELCOME TO TANGENT SCIENCE FANTASY ROLE PLAYING ENGINE', longParagraph]
      }
    });

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const topMarquee = page.locator('[data-marquee-position="top"]');
    await expect(topMarquee).toBeVisible({ timeout: 8000 });
    await expect(topMarquee.locator('[data-ticker-phase="holding"]')).toBeVisible({ timeout: 15000 });

    // Ensure the full paragraph is visible and wraps without single-line truncation classes
    await expect(topMarquee.getByText(/built for science-fantasy campaigns\./i)).toBeVisible();
    await expect(topMarquee.locator('.truncate')).toHaveCount(0);
  });
});
