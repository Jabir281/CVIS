import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { parseFaculty, parseSite } from '../../lib/content/schema';

const readContent = (name: string) =>
  JSON.parse(readFileSync(new URL(`../../content/${name}.json`, import.meta.url), 'utf8'));
const faculty = parseFaculty(
  readContent('faculty'),
  parseSite(readContent('site')).media.portraits,
);

test('leadership cards reflow and their portrait, name and profile links navigate', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const leadership = page.getByRole('region', { name: 'Research Leadership' });
  const cards = leadership.getByRole('article');
  await expect(cards).toHaveCount(2);
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await leadership.scrollIntoViewIfNeeded();
    const [first, second] = await cards.evaluateAll((elements) =>
      elements.map((element) => element.getBoundingClientRect().toJSON()),
    );
    expect(width === 1440 ? second.left > first.left : second.top >= first.bottom).toBe(true);
    expect(await leadership.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(
      true,
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  for (const person of faculty) {
    const card = cards.filter({ has: page.getByRole('heading', { name: person.name }) });
    const href = `/people/${person.slug}`;
    const portrait = card.getByRole('link', { name: `Portrait of ${person.name}` });
    const name = card.getByRole('link', { name: person.name, exact: true });
    const profile = card.getByRole('link', { name: `View Profile for ${person.name}` });
    for (const link of [portrait, name, profile]) await expect(link).toHaveAttribute('href', href);
    await portrait.focus();
    await page.keyboard.press('Tab');
    await expect(name).toBeFocused();
    expect(await name.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe(
      'none',
    );
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(person.name);
    await page
      .getByRole('navigation', { name: 'Breadcrumb' })
      .getByRole('link', { name: 'Research Leadership' })
      .click();
    await expect(leadership).toBeVisible();
  }
  expect((await new AxeBuilder({ page }).include('#people').analyze()).violations).toEqual([]);
});

test('profile metadata, bibliography and contact render without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 840 },
    baseURL,
  });
  const page = await context.newPage();
  try {
    await page.goto('/');
    await expect(page.getByRole('region', { name: 'Research Leadership' })).toBeVisible();
    for (const person of faculty) {
      expect((await page.goto(`/people/${person.slug}`))?.status()).toBe(200);
      await expect(page).toHaveTitle(
        new RegExp(person.slug.includes('golam') ? 'Golam Rabiul Alam' : 'Ashraful Alam'),
      );
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(person.name);
      await expect(page.getByRole('heading', { name: 'Biography' })).toBeVisible();
      await expect(page.getByRole('link', { name: person.contact.email })).toHaveAttribute(
        'href',
        `mailto:${person.contact.email}`,
      );
      const publications = page.getByRole('region', { name: 'Research publications' });
      await expect(publications.getByRole('listitem')).toHaveCount(10);
      await expect(publications.getByRole('heading', { level: 3 })).toHaveText([
        ...new Set(person.publications.items.map(({ year }) => String(year))),
      ]);
      const links = publications.getByRole('listitem').getByRole('link');
      for (const [index, paper] of person.publications.items.entries()) {
        await expect(links.nth(index)).toHaveAttribute('href', paper.url);
        await expect(links.nth(index)).toContainText(paper.title);
      }
      await expect(
        publications.getByRole('link', { name: 'Research More', exact: true }),
      ).toHaveAttribute('href', person.scholarUrl);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  } finally {
    await context.close();
  }
});

test('unknown faculty route and unavailable portrait keep a usable experience', async ({
  page,
}) => {
  expect((await page.goto('/people/does-not-exist'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'We could not find that page' })).toBeVisible();
  await page.route('https://res.cloudinary.com/ttja25gl/image/upload/**', (route) => route.abort());
  await page.goto('/');
  const person = faculty[0];
  const portrait = page.getByRole('link', { name: `Portrait of ${person.name}` });
  await expect(portrait).toBeVisible();
  await portrait.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(person.name);
  await expect(page.getByRole('heading', { name: 'Biography' })).toBeVisible();
  expect((await new AxeBuilder({ page }).include('main').analyze()).violations).toEqual([]);
});
