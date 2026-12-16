import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { build } from 'esbuild';
import { MARK } from '../src/layout.ts';
import type { sculpture } from '../src/motion/sculpture.ts';

// The share images and app icons, drawn from HTML with the site's own stylesheet, so they carry the real brand
// colours. Run after a build, with the site served: node scripts/serve.ts, then node scripts/images.ts
const dist = new URL('../dist/', import.meta.url).pathname;
const out = new URL('../public/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const card = (width: number, height: number): string => `<!doctype html>
<html lang="en" data-mode="light"><head><meta charset="utf-8">
<link rel="stylesheet" href="/site.css">
<style>
  body { margin:0; width:${width}px; height:${height}px; position:relative; overflow:hidden;
    background: var(--cz-page); color:var(--cz-ink); font-family:var(--cz-font); }
  .brand { position:absolute; inset:64px auto auto 66px;display:flex;align-items:center;gap:12px;font-size:32px;font-weight:400; }
  .brand svg { width:44px;height:44px;fill:var(--cz-primary-9); }
  h1 { position:absolute; inset:214px auto auto 72px; font:400 82px/1 "Helvetica Neue",Arial,sans-serif; }
  em { font:italic 400 1.1em/.95 Georgia,serif; color:var(--cz-primary-9); }
  p {position:absolute;inset:auto auto 68px 72px; color:var(--quiet); font-size:24px;line-height:34px;}
  img {position:absolute;inset:66px 0 auto auto;width:640px;}
  @media(min-height:800px){
    img {inset:500px 120px auto auto; width:960px;}
    h1 {font-size:124px;inset:182px auto auto 72px;}
    p {inset:82px 72px auto auto;}
  }
</style></head><body>
<div class="brand">${MARK}<span>Crumza</span></div>
<h1>Motion that<br>feels <em>natural.</em></h1>
<p>For websites, desktop apps and mobile apps</p>
<img src="/loop.webp" alt="">
</body></html>`;

const icon = (size: number, inset: number): string => `<!doctype html>
<html lang="en" data-mode="light"><head><meta charset="utf-8"><link rel="stylesheet" href="/site.css">
<style>body { margin: 0; width: ${size}px; height: ${size}px; display: grid; place-items: center; background: var(--cz-page); }
svg.site-mark { width: ${size - inset * 2}px; height: ${size - inset * 2}px; fill: var(--cz-primary-9); }</style></head>
<body>${MARK}</body></html>`;

const browser = await chromium.launch({ args: ['--mute-audio'] });
// The poster and both cards use the same geometry and lighting as the live instrument.
const bundle = await build({
  entryPoints: [new URL('../src/motion/sculpture.ts', import.meta.url).pathname],
  bundle: true,
  write: false,
  format: 'iife',
  globalName: 'Scene',
});
const script = bundle.outputFiles[0];
if (!script) throw new Error('Missing sculpture bundle');
const poster = await browser.newPage();
await poster.addScriptTag({ content: script.text });
const data = await poster.evaluate(() => {
  const canvas = document.createElement('canvas');
  canvas.width = 1440;
  canvas.height = 1120;
  const scene = (window as Window & { Scene?: { sculpture: typeof sculpture } }).Scene;
  const draw = scene?.sculpture(canvas);
  if (!draw) throw new Error('WebGL2 is required to render the poster');
  draw({ wave: 0, stack: 0, phase: 3.16, yaw: 0, pitch: 0, hex: '#304bff' });
  return canvas.toDataURL('image/webp', 0.96).split(',')[1];
});
await poster.close();
if (!data) throw new Error('Unable to export sculpture');
for (const dir of [out, dist]) writeFileSync(`${dir}loop.webp`, Buffer.from(data, 'base64'));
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
  await page.goto(`${origin}/${file}`);
  await page.screenshot({ path: `${out}${name}` });
  await page.close();
  rmSync(`${dist}${file}`);
}
await browser.close();
console.log(`images: ${shots.map(([name]) => name).join(', ')}`);
