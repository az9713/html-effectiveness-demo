import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const dir = path.dirname(fileURLToPath(import.meta.url));
const files = [
  '00-index.html',
  '01-effective-html-principles.html',
  '02-decision-comparison.html',
  '03-code-review-map.html',
  '04-prototype-playground.html',
  '05-report-timeline.html',
  '06-export-editor.html',
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text());
});

const results = [];
for (const file of files) {
  await page.goto('file:///' + path.join(dir, file).replaceAll('\\', '/'));
  const title = await page.title();
  const h1 = await page.locator('h1').first().innerText();
  const linkCount = await page.locator('a[href]').count();
  results.push({ file, title, h1, linkCount });
}

await page.goto('file:///' + path.join(dir, '02-decision-comparison.html').replaceAll('\\', '/'));
await page.getByText('Low risk').click();
const visibleOptions = await page.locator('.option:visible h2').allInnerTexts();

await page.goto('file:///' + path.join(dir, '04-prototype-playground.html').replaceAll('\\', '/'));
await page.locator('#press').fill('300');
const cssHas300 = (await page.locator('#cssOut').innerText()).includes('300ms');

await page.goto('file:///' + path.join(dir, '06-export-editor.html').replaceAll('\\', '/'));
await page.locator('#goal').fill('Teach me when to request HTML artifacts');
const exportUpdated = (await page.locator('#preview').innerText()).includes('Teach me when');

await browser.close();

const report = { results, visibleOptions, cssHas300, exportUpdated, errors };
console.log(JSON.stringify(report, null, 2));
if (errors.length || !cssHas300 || !exportUpdated || visibleOptions.length !== 2) {
  process.exitCode = 1;
}
