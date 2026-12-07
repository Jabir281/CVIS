import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseFaculty, parseSite, parseGoal, safeSource } from '../lib/content/schema.ts';

const raw = JSON.parse(await readFile(new URL('../content/site.json', import.meta.url), 'utf8'));
const goal = JSON.parse(await readFile(new URL('../content/goal.json', import.meta.url), 'utf8'));
const rawFaculty = JSON.parse(await readFile(new URL('../content/faculty.json', import.meta.url), 'utf8'));

test('the authoritative content loads and excludes unexpected private fields', () => {
  const site = parseSite({ ...raw, privateReviewer: 'synthetic-test-only' });
  assert.equal(site.research.length, 6);
  assert.equal(Object.hasOwn(site, 'privateReviewer'), false);
  assert.equal(parseGoal(goal).status, 'draft');
});

test('unsafe, deceptive, credential-bearing and non-allowlisted source URLs are rejected', () => {
  for (const url of ['javascript:alert(1)', 'data:text/html,test', 'http://cvis.bracu.ac.bd/', 'https://cvis.bracu.ac.bd.evil.example/', 'https://test@cvis.bracu.ac.bd/', 'https://cvis.bracu.ac.bd:8080/']) {
    assert.throws(() => safeSource(url));
  }
  assert.equal(safeSource(raw.legacyContact), raw.legacyContact);
});

test('duplicate IDs, malformed collections, raw markup and oversized values fail validation', () => {
  assert.throws(() => parseSite({ ...raw, research: [raw.research[0], raw.research[0]] }), /Duplicate/);
  assert.throws(() => parseSite({ ...raw, research: {} }));
  assert.throws(() => parseSite({ ...raw, name: '<script>alert(1)</script>' }));
  assert.throws(() => parseSite({ ...raw, name: 'x'.repeat(2001) }));
  assert.throws(() => parseSite({ ...raw, navigation: [{ label: 'Unsafe', href: '//evil.example' }] }));
});

test('preview claims cannot silently become published or lose the review notice', () => {
  assert.throws(() => parseSite({ ...raw, hero: { ...raw.hero, status: 'published' } }));
  assert.throws(() => parseGoal({ ...goal, approvalStatus: 'APPROVED' }));
  assert.throws(() => parseGoal({ ...goal, reviewNotice: 'Official laboratory mission' }));
});

test('collaboration provenance and distinct plain-text names are required', () => {
  const { collaborations } = parseSite(raw);
  assert.equal(collaborations.institutions.length, 6);
  assert.throws(() => parseSite({ ...raw, collaborations: { ...collaborations, sourceUrl: 'https://example.com/' } }));
  assert.throws(() => parseSite({ ...raw, collaborations: { ...collaborations, institutions: ['Same name', 'Same name'] } }), /distinct/);
  assert.throws(() => parseSite({ ...raw, collaborations: { ...collaborations, institutions: ['One', '<b>Two</b>'] } }));
});

test('faculty records have distinct routes, portrait references and Scholar bibliographies', () => {
  const faculty = parseFaculty(rawFaculty, parseSite(raw).media.portraits);
  assert.deepEqual(faculty.map(({ slug }) => slug), ['md-ashraful-alam', 'md-golam-rabiul-alam']);
  for (const person of faculty) {
    assert.equal(person.portraitApproval, 'NEEDS_APPROVAL');
    assert.equal(person.publications.latestTen, true);
    assert.equal(person.publications.items.length, 10);
    assert.equal(person.publications.items[0].year, 2026);
    const years = person.publications.items.map(({ year }) => year);
    assert.deepEqual(years, [...years].sort((a, b) => b - a));
  }
});

test('faculty validation rejects cross-account links, duplicates and incomplete latest-ten claims', () => {
  const portraits = parseSite(raw).media.portraits;
  const [first, second] = rawFaculty;
  const { items } = first.publications;
  const validate = (papers, latestTen = true) =>
    parseFaculty([{ ...first, publications: { ...first.publications, latestTen, items: papers } }], portraits);
  assert.throws(() => validate([second.publications.items[0], ...items.slice(1)]), /mismatched/);
  assert.throws(() => validate([items[0], items[0], ...items.slice(2)]), /Duplicate/);
  assert.throws(() => validate(items.slice(1)), /Incomplete/);
  assert.doesNotThrow(() => validate([], false));
  assert.throws(() => parseFaculty([{ ...first, portrait: 'unreviewed' }], portraits), /portrait/);
});
