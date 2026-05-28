import { test } from 'node:test';
import assert from 'node:assert/strict';
import { liveDom, click } from './helpers.mjs';

test('hamburger toggles the mobile menu and tracks aria-expanded', () => {
  const { window } = liveDom();
  const { document } = window;
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  assert.equal(navLinks.classList.contains('open'), false, 'menu should start closed');
  assert.equal(hamburger.getAttribute('aria-expanded'), 'false');

  click(window, hamburger);
  assert.equal(navLinks.classList.contains('open'), true, 'menu should open on click');
  assert.equal(hamburger.classList.contains('active'), true);
  assert.equal(hamburger.getAttribute('aria-expanded'), 'true');

  click(window, hamburger);
  assert.equal(navLinks.classList.contains('open'), false, 'menu should close on second click');
  assert.equal(hamburger.getAttribute('aria-expanded'), 'false');
});

test('clicking a nav link closes the open mobile menu', () => {
  const { window } = liveDom();
  const { document } = window;
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  click(window, hamburger);
  assert.equal(navLinks.classList.contains('open'), true);

  click(window, navLinks.querySelector('a'));
  assert.equal(navLinks.classList.contains('open'), false, 'menu should close after navigating');
  assert.equal(hamburger.getAttribute('aria-expanded'), 'false');
});
