import { test } from 'node:test';
import assert from 'node:assert/strict';
import { liveDom, click } from './helpers.mjs';

function items(document) {
  return [...document.querySelectorAll('.faq-item')];
}

test('opening a FAQ item marks it active and expanded', () => {
  const { window } = liveDom();
  const { document } = window;
  const [first] = items(document);

  assert.equal(first.classList.contains('active'), false, 'should start collapsed');

  click(window, first.querySelector('.faq-question'));
  assert.equal(first.classList.contains('active'), true);
  assert.equal(first.querySelector('.faq-question').getAttribute('aria-expanded'), 'true');
});

test('opening one FAQ item closes the others (accordion behaviour)', () => {
  const { window } = liveDom();
  const { document } = window;
  const [first, second] = items(document);

  click(window, first.querySelector('.faq-question'));
  click(window, second.querySelector('.faq-question'));

  assert.equal(second.classList.contains('active'), true, 'second should be open');
  assert.equal(first.classList.contains('active'), false, 'first should have auto-closed');
  assert.equal(first.querySelector('.faq-question').getAttribute('aria-expanded'), 'false');
});

test('clicking an open FAQ item closes it', () => {
  const { window } = liveDom();
  const { document } = window;
  const [first] = items(document);
  const question = first.querySelector('.faq-question');

  click(window, question);
  assert.equal(first.classList.contains('active'), true);

  click(window, question);
  assert.equal(first.classList.contains('active'), false, 'second click should collapse it');
  assert.equal(question.getAttribute('aria-expanded'), 'false');
});
