/**
 * Hedva Dwek — Screenshot generator
 * Requires: npm install puppeteer
 * Run: node exports/puppeteer-screenshot.js
 *
 * Generates 1920px-wide full-page PNGs in the exports/ folder.
 */

const puppeteer = require('puppeteer');
const path      = require('path');
const fs        = require('fs');

const pages = [
  { name: 'export-home',    file: 'index.html'   },
  { name: 'export-catalog', file: 'catalog.html' },
  { name: 'export-about',   file: 'about.html'   },
  { name: 'export-contact', file: 'contact.html' },
];

const ROOT     = path.resolve(__dirname, '..');
const OUT_DIR  = __dirname;

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });

  for (const page of pages) {
    const url    = 'file://' + path.join(ROOT, page.file);
    const outPath = path.join(OUT_DIR, page.name + '.png');

    const p = await browser.newPage();
    await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
    await p.goto(url, { waitUntil: 'networkidle0' });

    /* Wait for reveal animations */
    await new Promise(r => setTimeout(r, 1200));

    /* Trigger all reveals */
    await p.evaluate(() => {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    });

    await new Promise(r => setTimeout(r, 400));

    await p.screenshot({ path: outPath, fullPage: true });
    console.log('Saved:', outPath);
    await p.close();
  }

  await browser.close();
  console.log('Done. All screenshots saved to exports/');
})();
