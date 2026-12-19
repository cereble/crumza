import { designApp } from '../apps/design.ts';
import { docsApp } from '../apps/docs.ts';
import { editorApp } from '../apps/editor.ts';
import { sheetsApp } from '../apps/sheets.ts';
import { slidesApp } from '../apps/slides.ts';
import { desktopParts, type Workspace, workspaces } from '../desktop-parts.ts';
import { svg } from '../docs/icons.ts';
import { BOOT } from '../layout.ts';
import { copy } from './parts.ts';
import { workspacePicker } from './workspaces.ts';

const renderers: Record<Workspace, (id: string) => string> = {
  editor: editorApp,
  design: designApp,
  docs: docsApp,
  sheets: sheetsApp,
  slides: slidesApp,
};

// Give each desktop example its own viewport, keyboard shortcuts and focus. Each is editor.html and so on, which
// Cloudflare serves at /showcase/desktop/editor: the pages link that address, never the file, which redirects.
export function desktopFrames(sprite: string) {
  return Object.entries(renderers).map(([key, render]) => ({
    file: `${key}.html`,
    html: `<!doctype html>
<html lang="en" data-cz-density="comfortable" data-cz-corners="squircle" data-look-name="cobalt">
<head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${workspaces[key as Workspace]} demo | Crumza</title>
<script>${BOOT}</script>
<link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/desktop.css">
<style>html,body {height:100%;margin:0;overflow:hidden;}</style>
</head><body>${sprite}<div class="win-app">${render(key)}</div><script src="/desktop.js"></script></body></html>`,
  }));
}

export const desktop = `<section class="wrap desk" data-desk>
  <div class="desk-intro">
    <h1 class="display">Desktop playground</h1>
    ${workspacePicker('editor')}
  </div>
  <noscript>
    <style>.desk :is(.desk-backdrop,.desk-tools,.desk-hint,[data-workspaces]){display:none}</style>
    ${Object.entries(workspaces)
      .map(
        ([key, name]) => `<section class="desk-static">
      <h2><a href="/showcase/desktop/${key}" class="cz-link">${name}</a></h2>
      ${desktopParts
        .filter((part) => part.app === key)
        .map(
          (part) =>
            `<p id="${part.slug}"><strong>${part.name}</strong> ${part.summary} <code>npx crumza add ${part.slug}</code></p>`,
        )
        .join('')}
    </section>`,
      )
      .join('')}
  </noscript>
  <div class="desk-tools">
    <label class="desk-select"><select aria-label="Choose a desktop component">
      ${Object.entries(workspaces)
        .map(
          ([id, title]) =>
            `<optgroup label="${title}">${desktopParts
              .filter((d) => d.app === id)
              .map((d) => `<option value="${d.slug}" data-app="${id}" data-hint="${d.summary}">${d.name}</option>`)
              .join('')}</optgroup>`,
        )
        .join('')}
    </select>${svg('chevron')}</label>
    ${copy('npx crumza add menubar')}
    <button class="cz-button" data-variant="soft" data-tone="neutral" data-zoom aria-pressed="false" type="button">Full layout</button>
    <a class="cz-button" data-tone="neutral" data-open-demo aria-label="Open demo in a new tab" title="Open demo in a new tab" target="_blank" rel="noopener" href="/showcase/desktop/editor"><span>Open demo</span> ${svg('arrow')}</a>
  </div>
  <p class="desk-hint" role="status"></p>
  <div class="desk-backdrop">
    <div class="desk-stage" data-cz-detail="/docs/components/"><iframe title="Desktop demo" data-frame></iframe></div>
  </div>
  <div class="desk-note"><span>Edits stay in this demo until you switch apps or reload.</span><a class="more" href="/docs/components/#desktop">All desktop components ${svg('arrow')}</a></div>
</section>`;
