import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseDom, ROOT, SITE_URL } from './helpers.mjs';

const { document } = parseDom().window;

function jsonLdBlocks() {
  return [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map((s) => JSON.parse(s.textContent));
}

test('all JSON-LD blocks are valid JSON', () => {
  const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
  assert.ok(scripts.length >= 2, 'expected LocalBusiness and FAQ JSON-LD blocks');
  for (const s of scripts) {
    assert.doesNotThrow(() => JSON.parse(s.textContent), 'JSON-LD block is not valid JSON');
  }
});

test('the business JSON-LD has the fields Google needs for a local listing', () => {
  const biz = jsonLdBlocks().find((b) => b['@type'] === 'GeneralContractor');
  assert.ok(biz, 'no GeneralContractor JSON-LD block found');

  assert.equal(biz['@context'], 'https://schema.org');
  assert.ok(biz.name, 'missing name');
  assert.match(biz.telephone, /\d/, 'missing/invalid telephone');
  assert.equal(biz.url, SITE_URL.replace(/\/$/, ''), 'business url should match canonical host');

  const addr = biz.address;
  assert.ok(addr && addr['@type'] === 'PostalAddress', 'missing PostalAddress');
  for (const field of ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry']) {
    assert.ok(addr[field], `address missing ${field}`);
  }
});

test('FAQ JSON-LD questions match the FAQ rendered on the page', () => {
  const faq = jsonLdBlocks().find((b) => b['@type'] === 'FAQPage');
  assert.ok(faq, 'no FAQPage JSON-LD block found');
  assert.ok(Array.isArray(faq.mainEntity) && faq.mainEntity.length > 0, 'FAQ has no questions');

  for (const q of faq.mainEntity) {
    assert.equal(q['@type'], 'Question');
    assert.ok(q.name, 'question missing name');
    assert.ok(q.acceptedAnswer && q.acceptedAnswer.text, `answer missing for: ${q.name}`);
  }

  const schemaQuestions = faq.mainEntity.map((q) => q.name.trim()).sort();
  const visibleQuestions = [...document.querySelectorAll('.faq-question span:first-child')]
    .map((el) => el.textContent.trim())
    .sort();

  // Google flags FAQ rich-result markup that doesn't match on-page content.
  assert.deepEqual(schemaQuestions, visibleQuestions,
    'JSON-LD FAQ questions are out of sync with the visible FAQ');
});

test('canonical, og:url and sitemap all agree on the site URL', () => {
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content');

  assert.equal(canonical, SITE_URL, 'canonical href mismatch');
  assert.equal(ogUrl, SITE_URL, 'og:url mismatch');

  const sitemap = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
  const loc = sitemap.match(/<loc>([^<]+)<\/loc>/)?.[1];
  assert.equal(loc, SITE_URL, 'sitemap <loc> does not match canonical URL');
});

test('core SEO/social meta tags are present', () => {
  assert.ok(document.querySelector('title')?.textContent.trim(), 'missing <title>');
  assert.ok(document.querySelector('meta[name="description"]')?.getAttribute('content'),
    'missing meta description');
  assert.ok(document.querySelector('meta[property="og:title"]'), 'missing og:title');
  assert.ok(document.querySelector('meta[property="og:image"]'), 'missing og:image');
  assert.ok(document.querySelector('meta[name="twitter:card"]'), 'missing twitter:card');

  assert.equal(document.querySelectorAll('h1').length, 1, 'page should have exactly one <h1>');
});
