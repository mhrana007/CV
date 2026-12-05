import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

test('renders verified portfolio content and base-path resume links', async ({ page }) => {
  await page.goto('/CV/');
  await expect(page.getByRole('heading', { name: 'Building useful systems for complex work.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'AI SMART Assistance' })).toBeVisible();
  await expect(page.locator('.project-item')).toHaveCount(6);
  await expect(page.locator('a[href="/CV/Mehedi_Hasan_CV.pdf"]').first()).toBeVisible();
  await expect.poll(() => page.locator('.portrait-frame img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  expect((await page.request.get('/CV/Mehedi_Hasan_CV.pdf')).status()).toBe(200);
  expect(existsSync(resolve('dist/Mehedi_Hasan_CV_old.pdf'))).toBe(false);
  const static404 = await page.request.get('/CV/404.html');
  expect(static404.status()).toBe(200);
  expect(await static404.text()).toContain('href="/CV/"');
});

test('contact shows the shared international phone number and call actions', async ({ page }) => {
  await page.goto('/CV/');
  const contact = page.locator('#contact');
  await expect(contact.getByRole('link', { name: 'mhrana.csse@gmail.com' })).toHaveAttribute('href', 'mailto:mhrana.csse@gmail.com');
  await expect(contact.getByRole('link', { name: '+8801751339533' })).toHaveAttribute('href', 'tel:+8801751339533');
  await expect(contact.getByRole('link', { name: 'Call me' })).toHaveAttribute('href', 'tel:+8801751339533');
  await expect(contact.getByRole('button', { name: 'Copy email' })).toBeVisible();
  await expect(contact.getByRole('link', { name: 'Connect on LinkedIn' })).toBeVisible();
});

test('mobile menu and persisted theme control work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/CV/');
  const menu = page.getByRole('button', { name: 'Open navigation' });
  await menu.click();
  await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  const theme = page.getByRole('combobox', { name: 'Color theme' });
  await theme.selectOption('dark');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await theme.selectOption('system');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('portfolio-theme'))).toBe('system');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('keyboard, copy-email, and accessibility basics work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/CV/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const projectCard = page.locator('.project-item').first();
  await projectCard.hover();
  expect(await projectCard.evaluate((card) => getComputedStyle(card).transform)).not.toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await projectCard.hover();
  expect(await projectCard.evaluate((card) => getComputedStyle(card).transform)).toBe('none');
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.evaluate(() => navigator.clipboard.readText())).resolves.toBe('mhrana.csse@gmail.com');
  for (const theme of ['light', 'dark']) {
    await page.getByRole('combobox', { name: 'Color theme' }).selectOption(theme);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
    expect(results.violations, `${theme} theme`).toEqual([]);
  }
});

test('layout has no horizontal overflow at target widths', async ({ page }) => {
  for (const width of [320, 360, 375, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/CV/');
    const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test('desktop, tablet, and mobile layouts fit light, dark, and system themes', async ({ page }) => {
  await page.goto('/CV/');
  const theme = page.getByRole('combobox', { name: 'Color theme' });
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const selection of ['light', 'dark', 'system']) {
      await theme.selectOption(selection);
      const schemes = selection === 'system' ? ['light', 'dark'] : [selection];
      for (const scheme of schemes) {
        await page.emulateMedia({ colorScheme: scheme as 'light' | 'dark' });
        if (scheme === 'dark') await expect(page.locator('html')).toHaveClass(/dark/);
        else await expect(page.locator('html')).not.toHaveClass(/dark/);
        const layout = await page.evaluate(() => ({
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: document.documentElement.clientWidth,
          darkTheme: document.documentElement.classList.contains('dark'),
        }));
        expect(layout.documentWidth, `${width}px ${selection}/${scheme} overflow`).toBeLessThanOrEqual(layout.viewportWidth);
        expect(layout.darkTheme, `${width}px ${selection}/${scheme} theme`).toBe(scheme === 'dark');
      }
    }
  }
});

test('unknown SPA route returns home through the router basename', async ({ page }) => {
  await page.goto('/CV/not-a-real-page');
  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
  await page.getByRole('link', { name: 'Return Home' }).click();
  await expect(page).toHaveURL(/\/CV\/?$/);
});

test('navigation tracks sections and footer returns to the top', async ({ page }) => {
  await page.goto('/CV/');
  const projectsNav = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' });
  await page.locator('#projects').scrollIntoViewIfNeeded();
  await expect(projectsNav).toHaveAttribute('aria-current', 'location');
  await page.getByRole('link', { name: /Back to top/ }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(100);
  await expect(page).toHaveURL(/#top$/);
});

test('resume download, social links, and project hover are available', async ({ page }) => {
  await page.goto('/CV/');
  const download = page.getByRole('link', { name: 'Download CV' });
  await expect(download).toHaveAttribute('href', '/CV/Mehedi_Hasan_CV.pdf');
  await expect(page.getByRole('link', { name: 'Open resume PDF' })).toHaveAttribute('target', '_blank');
  const downloadEvent = page.waitForEvent('download');
  await download.click();
  expect((await downloadEvent).suggestedFilename()).toBe('Mehedi_Hasan_CV.pdf');
  for (const [name, host] of [['GitHub profile', 'github.com'], ['LinkedIn profile', 'linkedin.com'], ['Facebook profile', 'facebook.com']]) {
    await expect(page.getByRole('link', { name })).toHaveAttribute('href', new RegExp(`^https://(?:www\\.)?${host.replace('.', '\\.')}`));
  }
  const card = page.locator('.project-item').first();
  await card.hover();
  await expect(card).toHaveCSS('transform', /matrix\(1, 0, 0, 1, 0, -2\)/);
});

test('SEO metadata and structured profile data are present', async ({ page }) => {
  await page.goto('/CV/');
  await expect(page).toHaveTitle('Mehedi Hasan | Senior Full-Stack Engineer');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://mhrana007.github.io/CV/');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /senior full-stack engineer/i);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://mhrana007.github.io/CV/');
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(jsonLd ?? '')).toMatchObject({ '@type': 'Person', name: 'Mehedi Hasan', url: 'https://mhrana007.github.io/CV/' });
});

test('production page has no browser errors or broken local resources', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('requestfailed', (request) => errors.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText}`));
  page.on('response', (response) => {
    if (response.url().includes('127.0.0.1') && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto('/CV/');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.locator('#projects').scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('.portrait-frame img').evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(errors).toEqual([]);
});
