import { test } from 'node:test';
import assert from 'node:assert/strict';
import { liveDom, parseDom } from './helpers.mjs';

test('required fields are marked required in the markup', () => {
  const { document } = parseDom().window;
  for (const name of ['name', 'email', 'message']) {
    const field = document.querySelector(`#contactForm [name="${name}"]`);
    assert.ok(field, `contact form missing field: ${name}`);
    assert.ok(field.hasAttribute('required'), `field "${name}" should be required`);
  }
  assert.equal(
    document.querySelector('#contactForm [name="email"]').getAttribute('type'),
    'email',
    'email field should use type=email for browser validation',
  );
});

test('buildMailtoUrl encodes all fields so special characters survive', () => {
  const { window } = liveDom();
  const { buildMailtoUrl } = window.PathSite;

  const url = buildMailtoUrl('dennis@pathgc.com', {
    name: 'Smith & Co',
    email: 'a+b@example.com',
    phone: '604-595-1300',
    projectType: 'Office',
    message: 'Need a quote #2 for 50% of the floor',
  });

  assert.ok(url.startsWith('mailto:dennis@pathgc.com?'), 'wrong recipient/prefix');

  // The bug this guards: unencoded "&"/"#" used to truncate the body.
  const params = new URL(url).searchParams;
  const body = params.get('body');
  const subject = params.get('subject');

  assert.match(subject, /Office/);
  assert.match(body, /Name: Smith & Co/);
  assert.match(body, /Email: a\+b@example\.com/);
  assert.match(body, /Need a quote #2 for 50% of the floor/);
  assert.match(body, /\n/, 'body should contain real newlines, not literal %0A');
});

test('buildMailtoUrl substitutes friendly defaults for empty optional fields', () => {
  const { window } = liveDom();
  const url = window.PathSite.buildMailtoUrl('dennis@pathgc.com', {
    name: 'Jane', email: 'jane@example.com', message: 'Hi',
  });
  const body = new URL(url).searchParams.get('body');
  assert.match(body, /Phone: Not provided/);
  assert.match(body, /Project Type: Not specified/);
});

test('submitting the form is intercepted and shows a status message', () => {
  const dom = liveDom();
  const { document } = dom.window;
  const form = document.getElementById('contactForm');

  document.querySelector('[name="name"]').value = 'Jane';
  document.querySelector('[name="email"]').value = 'jane@example.com';
  document.querySelector('[name="message"]').value = 'Please call me.';

  const submit = new dom.window.Event('submit', { bubbles: true, cancelable: true });
  form.dispatchEvent(submit);

  assert.equal(submit.defaultPrevented, true, 'submit should be intercepted (no full page reload)');

  const status = document.getElementById('formStatus');
  assert.match(status.className, /success/);
  assert.ok(status.textContent.trim().length > 0, 'status message should be shown');
});
