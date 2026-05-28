import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseDom, ROOT, html } from './helpers.mjs';

const { document } = parseDom().window;

test('every in-page #anchor link resolves to an element with that id', () => {
  const anchors = [...document.querySelectorAll('a[href^="#"]')]
    .map((a) => a.getAttribute('href'))
    .filter((href) => href.length > 1); // ignore bare "#"

  const broken = anchors.filter((href) => !document.getElementById(href.slice(1)));
  assert.deepEqual(broken, [], `unresolved anchor targets: ${broken.join(', ')}`);
});

test('every relative <img src> points to a file that exists', () => {
  const srcs = [...document.querySelectorAll('img[src]')]
    .map((img) => img.getAttribute('src'))
    .filter((src) => !/^https?:|^data:|^\/\//.test(src));

  assert.ok(srcs.length > 0, 'expected at least one local image');
  const missing = srcs.filter((src) => !existsSync(join(ROOT, src)));
  assert.deepEqual(missing, [], `missing image files: ${missing.join(', ')}`);
});

test('every CSS url(images/...) reference points to a file that exists', () => {
  const refs = [...html.matchAll(/url\(\s*['"]?(images\/[^'")]+)['"]?\s*\)/g)]
    .map((m) => m[1]);

  assert.ok(refs.length > 0, 'expected at least one CSS image reference');
  const missing = refs.filter((src) => !existsSync(join(ROOT, src)));
  assert.deepEqual(missing, [], `missing CSS image files: ${missing.join(', ')}`);
});

test('tel: links use a consistent, dialable number', () => {
  const tels = [...document.querySelectorAll('a[href^="tel:"]')]
    .map((a) => a.getAttribute('href'));

  assert.ok(tels.length > 0, 'expected at least one tel: link');
  for (const href of tels) {
    assert.match(href, /^tel:[0-9+\-]+$/, `malformed tel link: ${href}`);
  }
  const unique = new Set(tels);
  assert.equal(unique.size, 1, `phone number is inconsistent across links: ${[...unique].join(', ')}`);
});

test('mailto: links are well-formed email addresses', () => {
  const mailtos = [...document.querySelectorAll('a[href^="mailto:"]')]
    .map((a) => a.getAttribute('href').replace(/^mailto:/, '').split('?')[0]);

  assert.ok(mailtos.length > 0, 'expected at least one mailto: link');
  for (const addr of mailtos) {
    assert.match(addr, /^[^@\s]+@[^@\s]+\.[^@\s]+$/, `malformed email: ${addr}`);
  }
});

test('external links that open a new tab set rel="noopener"', () => {
  const blank = [...document.querySelectorAll('a[target="_blank"]')];
  const unsafe = blank
    .filter((a) => !/\bnoopener\b/.test(a.getAttribute('rel') || ''))
    .map((a) => a.getAttribute('href'));
  assert.deepEqual(unsafe, [], `target=_blank links missing rel=noopener: ${unsafe.join(', ')}`);
});
