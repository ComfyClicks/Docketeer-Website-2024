import { test, expect } from './fixtures';

test('switching mobile demos recreates the player with the selected recording', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  const original = await page.getByRole('figure', { name: 'Containers demo' }).locator('video').elementHandle();
  expect(original).not.toBeNull();
  const poster = await original!.getAttribute('poster');
  await page.getByRole('button', { name: 'Next demo' }).click();
  const images = page.getByRole('figure', { name: 'Images demo' }).locator('video');
  await expect(images).toBeVisible();
  expect(await images.getAttribute('poster')).not.toBe(poster);
  await page.getByRole('button', { name: 'Previous demo' }).click();
  const reset = page.getByRole('figure', { name: 'Containers demo' }).locator('video');
  await expect(reset).toBeVisible();
  expect(await original!.evaluate(element => element.isConnected)).toBe(false);
  await expect(reset).toHaveAttribute('poster', poster!);
  await expect(reset).toHaveAttribute('preload', 'none');
});

test('current content and native section destinations render', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Introducing Docketeer XX' })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Meet The Docketeer Team!' })).toBeAttached();
  await expect(page.getByTestId('feature-card')).toHaveCount(9);
  const nav = page.getByRole('navigation');
  for (const [label, id] of [['Home', 'home'], ['Features', 'features'], ['Demo', 'demo'], ['Get Started', 'getstarted'], ['Team', 'team']]) {
    await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', `#${id}`);
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.getByRole('link', { name: 'Start Exploring' })).toHaveAttribute('href', '#features');
});

test('menu exposes expanded state, closes with Escape and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation')).toHaveCSS('background-color', 'rgb(9, 13, 27)');
  await expect(page.locator('#primary-links')).toHaveCSS('background-color', 'rgb(9, 13, 27)');
  await page.getByRole('navigation').getByRole('link', { name: 'Home', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
});

test('mobile cards and demo controls reflow with enlarged text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.locator('#features p, #demo button:visible, #home a').evaluateAll(elements =>
      elements.filter(element => element.scrollWidth > element.clientWidth).map(element => element.textContent),
    );
    expect(overflow).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('paired actions match and card rows stay centered with uniform heights', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1440, 800, 600, 375, 320]) {
    await page.setViewportSize({ width, height: 800 });
    for (const selector of ['#home a', '#getstarted a']) {
      const sizes = await page.locator(selector).evaluateAll(links => links.map(link => {
        const { width, height } = link.getBoundingClientRect();
        return { width, height };
      }));
      expect(sizes).toHaveLength(2);
      expect(sizes[0]).toEqual(sizes[1]);
    }
    for (const selector of ['#features .card', '#team .card']) {
      const cards = await page.locator(selector).evaluateAll(elements => elements.map(element => {
        const { left, right, top, height } = element.getBoundingClientRect();
        return { left, right, top, height };
      }));
      expect(new Set(cards.map(card => card.height)).size).toBe(1);
      for (const top of new Set(cards.map(card => card.top))) {
        const row = cards.filter(card => card.top === top);
        const { left } = row[0];
        const { right } = row[row.length - 1];
        expect(Math.abs(left - (width - right))).toBeLessThan(1);
        expect(right - left).toBeLessThanOrEqual(928);
      }
    }
  }
});

test('choosing a section closes the menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.click();
  await page.getByRole('navigation').getByRole('link', { name: 'Demo', exact: true }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

const names = ['Containers', 'Images', 'Data Visualization', 'Time-Series', 'Metrics', 'Cluster Metrics', 'Configuration', 'Others'];

test('mobile demo reaches every entry and wraps in both directions', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  for (const name of names) {
    await expect(page.getByRole('figure', { name: `${name} demo`, exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Next demo' }).click();
  }
  await expect(page.getByRole('figure', { name: 'Containers demo' })).toBeVisible();
  for (const name of [...names].reverse()) {
    await page.getByRole('button', { name: 'Previous demo' }).click();
    await expect(page.getByRole('figure', { name: `${name} demo`, exact: true })).toBeVisible();
  }
});

test('all eight demo options have equal pixel sizes in both grid layouts', async ({ page }) => {
  await page.goto('/#demo');
  await page.evaluate(() => document.fonts.ready);
  const buttons = page.locator('[data-demo-index]');
  await expect(buttons).toHaveCount(8);
  for (const width of [1440, 1177, 768, 701]) {
    await page.setViewportSize({ width, height: 900 });
    const sizes = await buttons.evaluateAll(elements => elements.map(element => {
      const box = element.getBoundingClientRect();
      return { width: box.width, height: box.height };
    }));
    expect(sizes[0].width).toBeGreaterThan(0);
    expect(Number.isInteger(sizes[0].width)).toBe(true);
    expect(sizes[0].height).toBeGreaterThanOrEqual(44);
    for (const size of sizes) expect(size).toEqual(sizes[0]);
  }
});

test('desktop controls select the rendered demo and expose selected state', async ({ page }) => {
  await page.goto('/');
  for (const name of [...names.slice(0, 6), 'Configurations', 'Others']) {
    const button = page.getByRole('button', { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('figure', { name: `${name} demo`, exact: true })).toBeVisible();
    await expect(page.getByRole('button', { pressed: true })).toHaveCount(1);
  }
});

test('breakpoint changes restore focus after CSS hides the active control', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await menu.focus();
  await menu.click();
  await menu.evaluate(element => element.blur());
  await page.setViewportSize({ width: 1440, height: 900 });
  const home = page.getByRole('navigation').getByRole('link', { name: 'Home', exact: true });
  await expect(home).toBeFocused();
  await home.evaluate(element => element.blur());
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('page exposes landmarks, one primary heading, and named images and links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  const href = await page.getByRole('link', { name: 'Skip to content' }).getAttribute('href');
  await expect(page.locator(href!)).toHaveAttribute('tabindex', '-1');
  for (const image of await page.locator('img').all()) await expect(image).toHaveAttribute('alt', /.*/);
  for (const link of await page.getByRole('link').all()) await expect(link).toHaveAccessibleName(/.+/);
});

test('selected demo survives crossing the mobile breakpoint', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto('/');
  const images = page.getByRole('button', { name: 'Images', exact: true });
  await images.click();
  await images.focus();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole('figure', { name: 'Images demo', exact: true })).toBeVisible();
  const next = page.getByRole('button', { name: 'Next demo' });
  await expect(next).toBeFocused();
  await next.click();
  await page.setViewportSize({ width: 1024, height: 900 });
  const selected = page.getByRole('button', { name: 'Data Visualization', exact: true });
  await expect(selected).toHaveAttribute('aria-pressed', 'true');
  await expect(selected).toBeFocused();
});

test('demo playback is user-controlled and media does not preload video', async ({ page }) => {
  await page.goto('/');
  const figure = page.getByRole('figure', { name: 'Containers demo' });
  const video = figure.locator('video');
  await expect(video).toBeAttached();
  await expect(figure.getByRole('button')).toHaveAttribute('aria-label', 'Play Containers demonstration');
  expect(await video.evaluate((element: HTMLVideoElement) => element.autoplay)).toBe(false);
  await expect(video).toHaveAttribute('preload', 'none');
  expect(await video.getAttribute('poster')).toBeTruthy();
  expect(Number(await video.getAttribute('width'))).toBeGreaterThan(0);
  expect(Number(await video.getAttribute('height'))).toBeGreaterThan(0);
  expect(await video.locator('source').evaluateAll(elements => elements.map(element => element.getAttribute('type')))).toEqual(['video/mp4; codecs="av01.0.04M.08"', 'video/mp4']);
  await page.getByRole('button', { name: 'Data Visualization', exact: true }).click();
  const sources = page.getByRole('figure', { name: 'Data Visualization demo' }).locator('video source');
  expect(await sources.evaluateAll(elements => elements.map(element => element.getAttribute('type')))).toEqual(['video/mp4']);
  await expect(sources.first()).toHaveAttribute('src', /data-visualization-540p-h264[^/]*\.mp4$/);
});
