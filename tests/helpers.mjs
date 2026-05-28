import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(here, '..');
export const HTML_PATH = join(ROOT, 'index.html');
export const html = readFileSync(HTML_PATH, 'utf8');

export const SITE_URL = 'https://pathgc.com/';

// Parse-only DOM: no inline scripts run. Use for static checks (links, markup).
export function parseDom() {
  return new JSDOM(html, { url: SITE_URL });
}

// Live DOM: runs the page's inline scripts with browser APIs jsdom lacks
// stubbed in. Use for behavioural checks (nav, FAQ, contact form).
export function liveDom({ reducedMotion = false } = {}) {
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (err) => {
    // The contact form assigns window.location.href = 'mailto:...', which
    // jsdom reports as an unimplemented navigation. That is expected here.
    if (/Not implemented: navigation/.test(err.message)) return;
    throw err;
  });

  return new JSDOM(html, {
    url: SITE_URL,
    runScripts: 'dangerously',
    virtualConsole,
    beforeParse(window) {
      window.IntersectionObserver = class {
        constructor(cb) { this.cb = cb; }
        observe() {}
        unobserve() {}
        disconnect() {}
        takeRecords() { return []; }
      };
      window.matchMedia = (query) => ({
        matches: reducedMotion && /prefers-reduced-motion\s*:\s*reduce/.test(query),
        media: query,
        onchange: null,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
        dispatchEvent() { return false; },
      });
    },
  });
}

export function click(window, el) {
  el.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
}
