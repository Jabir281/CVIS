import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage sections, internal routes and responsive accessibility', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Advancing Spatial Intelligence & Computational Vision');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
  }
  await page.getByRole('link', { name: 'Explore this area' }).first().click();
  await expect(page).toHaveURL(/research\/computer-vision$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Computer Vision');
  expect(errors).toEqual([]);
});

test('mobile navigation supports Escape, focus return and route close', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const summary = page.locator('summary');
  await summary.click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(summary).toBeFocused();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
  await summary.click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Research Areas' }).click();
  await expect(page.locator('#research')).toBeInViewport();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
});

test('all 3D views animate without controls and retain manual rotation', async ({ page }) => {
  await page.addInitScript(() => {
    const prototype = WebGL2RenderingContext.prototype;
    const locate = prototype.getUniformLocation;
    const upload = prototype.uniformMatrix4fv;
    const modelViews = new WeakSet<WebGLUniformLocation>();
    prototype.getUniformLocation = function (program, name) {
      const location = locate.call(this, program, name);
      if (location && name === 'modelViewMatrix') modelViews.add(location);
      return location;
    };
    prototype.uniformMatrix4fv = function (location, transpose, values, sourceOffset, sourceLength) {
      if (location && modelViews.has(location) && this.canvas instanceof HTMLCanvasElement) {
        // Capture the rendered orientation without forcing a GPU readback on each assertion.
        const matrix = values instanceof Float32Array ? values : Array.from(values);
        const offset = sourceOffset ?? 0;
        this.canvas.dataset.testOrientation = [0, 2, 8, 10].map((index) => matrix[offset + index]).join(',');
      }
      upload.call(this, location, transpose, values, sourceOffset, sourceLength);
    };
  });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  for (const kind of ['hero', 'goal', 'brain']) {
    const figure = page.locator(`.scene-${kind}`);
    const canvas = figure.locator('canvas');
    await figure.evaluate((element) => element.scrollIntoView({ block: 'center' }));
    await expect(figure.locator('.scene-viewport')).toHaveAttribute('data-state', 'ready');
    await expect(figure.getByRole('button')).toHaveCount(0);
    await expect(figure.getByRole('radio')).toHaveCount(0);
    await expect(canvas).toHaveAttribute('data-test-orientation', /,/);
    const before = await canvas.getAttribute('data-test-orientation');
    await expect.poll(() => canvas.getAttribute('data-test-orientation')).not.toBe(before);
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  const goal = page.locator('.scene-goal');
  await goal.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const canvas = goal.locator('canvas');
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
  const still = await canvas.getAttribute('data-test-orientation');
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
  await expect(canvas).toHaveAttribute('data-test-orientation', still ?? '');
  await goal.getByRole('group', { name: 'Spatial helix view' }).press('ArrowRight');
  await expect(canvas).not.toHaveAttribute('data-test-orientation', still ?? '');
  const beforeDrag = await canvas.getAttribute('data-test-orientation');
  const box = await canvas.boundingBox();
  expect(box).toBeTruthy();
  if (!box) throw new Error('Scene canvas is missing');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 45, box.y + box.height / 2);
  await page.mouse.up();
  await expect(canvas).not.toHaveAttribute('data-test-orientation', beforeDrag ?? '');

  await page.getByRole('link', { name: 'Explore this area' }).first().click();
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.getByRole('link', { name: 'All research areas' }).click();
  await page.locator('.scene-hero').scrollIntoViewIfNeeded();
  await expect(page.locator('.scene-hero canvas')).toHaveCount(1);
});

test('WebGL failure shows the final helix poster without controls', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(type: string, ...args: unknown[]) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null;
        return Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto('/');
  const goal = page.locator('.scene-goal');
  await goal.scrollIntoViewIfNeeded();
  await expect(goal.locator('.scene-viewport')).toHaveAttribute('data-state', 'failed');
  await expect(goal.getByRole('img')).toHaveAccessibleName(/tapered spatial helix/);
  await expect(goal.getByRole('button')).toHaveCount(0);
  await expect(goal.locator('canvas')).toHaveCount(0);
});

test('collaborations loop left and offer a complete static list with either motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto('/');
  const section = page.getByRole('region', { name: 'Collaborations' });
  await expect(page.locator('#people + #collaborations')).toBeVisible();
  await expect(section.getByRole('listitem')).toHaveCount(6);
  await expect(section.getByRole('button')).toHaveCount(0);
  const track = section.locator('.collaborations-track');
  const left = await track.evaluate((element) => element.getBoundingClientRect().left);
  await expect.poll(() => track.evaluate((element) => element.getBoundingClientRect().left)).toBeLessThan(left);
  const loops = await track.evaluate((element) => {
    const [animation] = element.getAnimations();
    const [original, duplicate] = element.children;
    const duration = Number(animation.effect?.getComputedTiming().duration);
    animation.pause();
    return [1, 2, 3].map((cycle) => {
      animation.currentTime = (cycle - 1) * duration;
      const start = original.getBoundingClientRect().left;
      animation.currentTime = (cycle - 0.75) * duration;
      const firstQuarter = original.getBoundingClientRect().left;
      animation.currentTime = (cycle - 0.5) * duration;
      const secondQuarter = original.getBoundingClientRect().left;
      animation.currentTime = cycle * duration - 1;
      const beforeWrap = duplicate.getBoundingClientRect().left;
      animation.currentTime = cycle * duration;
      const afterWrap = original.getBoundingClientRect().left;
      return { first: start - firstQuarter, second: firstQuarter - secondQuarter, seam: Math.abs(beforeWrap - afterWrap) };
    });
  });
  for (const { first, second, seam } of loops) {
    expect(first).toBeGreaterThan(0);
    expect(Math.abs(first - second)).toBeLessThan(1);
    expect(seam).toBeLessThan(1);
  }

  const pause = page.getByRole('checkbox', { name: 'Pause page animations' });
  await pause.check();
  await expect(track).toHaveCSS('animation-name', 'none');
  await expect(section.locator('.collaborations-copy')).toBeHidden();
  const hero = page.locator('.scene-hero');
  await hero.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const canvas = hero.locator('canvas');
  await expect(canvas).toBeVisible();
  const still = await canvas.screenshot();
  expect((await canvas.screenshot()).equals(still)).toBe(true);
  await pause.uncheck();
  await expect(track).toHaveCSS('animation-name', 'collaborations-scroll');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(track).toHaveCSS('animation-name', 'none');
  await expect(section.getByRole('listitem')).toHaveCount(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('collaboration logos have accurate alternative text and restore names on error', async ({ page }) => {
  await page.route('**/v1796634629/uc-riverside.png', (route) => route.abort());
  await page.route('**/v1796634629/university-of-queensland.png', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><circle cx="10" cy="10" r="9"/></svg>',
    }),
  );
  await page.goto('/#collaborations');
  const section = page.getByRole('region', { name: 'Collaborations' });
  await expect(section.getByRole('listitem').first()).toHaveText('University of California, Riverside');
  await expect(section.getByRole('img', { name: 'University of California, Riverside' })).toHaveCount(0);
  await expect(section.getByRole('img', { name: 'The University of Queensland' })).toHaveCount(1);
  await expect(section.locator('.collaborations-copy')).toHaveAttribute('aria-hidden', 'true');
});

test('no-JavaScript visitors retain text, navigation and static illustrations', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3000/');
  await page.locator('summary').click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Advancing the Science of Visual Intelligence' })).toBeVisible();
  await expect(page.locator('.scene-poster svg')).toHaveCount(3);
  await expect(page.locator('.scene-goal').getByRole('img')).toHaveAccessibleName(/tapered spatial helix/);
  await expect(page.getByRole('region', { name: 'Collaborations' }).getByRole('listitem')).toHaveCount(6);
  await expect(page.locator('form')).toHaveCount(0);
  await context.close();
});

test('invalid routes, safe joining redirect and real response security headers', async ({ page, request }) => {
  const response = await page.goto('/research/does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'We could not find that page' })).toBeVisible();
  const redirect = await request.get('/join-us', { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe('/join');
  const first = await request.get('/');
  const second = await request.get('/');
  expect(first.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(first.headers()['content-security-policy']).not.toMatch(/unsafe-inline|unsafe-eval/);
  expect(first.headers()['content-security-policy']).not.toBe(second.headers()['content-security-policy']);
  expect(first.headers()['x-content-type-options']).toBe('nosniff');
});
