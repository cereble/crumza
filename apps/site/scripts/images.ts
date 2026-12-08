import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { MARK } from '../src/layout.ts';
import { ONE_LINER } from '../src/site.ts';

// The share images and app icons, drawn from HTML with the site's own stylesheet, so they carry the real brand
// colours. Run after a build, with the site served: node scripts/serve.ts, then node scripts/images.ts
const dist = new URL('../dist/', import.meta.url).pathname;
const out = new URL('../public/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const card = (width: number, height: number): string => `<!doctype html>
<html lang="en" data-mode="light" data-cz-corners="squircle"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..500&display=swap">
<link rel="stylesheet" href="/site.css">
<style>
  body { margin: 0; width: ${width}px; height: ${height}px; display: grid; align-content: space-between; box-sizing: border-box;
    padding: 72px; background: var(--cz-page); color: var(--cz-ink); font-family: var(--cz-font); }
  .brand { display: flex; align-items: center; gap: 18px; font-size: 40px; font-weight: 500; }
  .brand svg { width: 56px; height: 56px; fill: var(--cz-tone-9); }
  h1 { margin: 0; font-size: 96px; line-height: 104px; font-weight: 400; }
  p { margin: 20px 0 0; max-width: 960px; color: var(--cz-ink-2); font-size: 32px; line-height: 44px; }
  .scale { display: grid; grid-template-columns: repeat(12, 1fr); gap: 10px; }
  .scale span { height: 56px; border-radius: 14px; }
</style></head><body>
<div class="brand">${MARK}<span>Crumza</span></div>
<div><h1>One colour.<br>A whole interface.</h1><p>${ONE_LINER}</p></div>
<div class="scale">${Array.from({ length: 12 }, (_, i) => `<span style="background: var(--cz-primary-${i + 1})"></span>`).join('')}</div>
</body></html>`;

const icon = (size: number, inset: number): string => `<!doctype html>
<html lang="en" data-mode="light"><head><meta charset="utf-8"><link rel="stylesheet" href="/site.css">
<style>body { margin: 0; width: ${size}px; height: ${size}px; display: grid; place-items: center; background: var(--cz-page); }
svg { width: ${size - inset * 2}px; height: ${size - inset * 2}px; fill: var(--cz-tone-9); }</style></head>
<body>${MARK}</body></html>`;

const browser = await chromium.launch({ args: ['--mute-audio'] });
const shots: [string, string, number, number][] = [
  ['og.png', card(1200, 630), 1200, 630],
  ['og-square.png', card(1200, 1200), 1200, 1200],
  ['logo.png', icon(512, 48), 512, 512],
  ['icon-512.png', icon(512, 96), 512, 512],
  ['icon-192.png', icon(192, 36), 192, 192],
  ['apple-touch-icon.png', icon(180, 30), 180, 180],
];
const origin = process.env.SITE ?? 'http://localhost:4777';
for (const [name, html, width, height] of shots) {
  // Served from the site itself, so the stylesheet loads as it does for a visitor.
  const file = `__${name}.html`;
  writeFileSync(`${dist}${file}`, html);
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`${origin}/${file}`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${out}${name}` });
  await page.close();
  rmSync(`${dist}${file}`);
}
await browser.close();
console.log(`images: ${shots.map(([name]) => name).join(', ')}`);
