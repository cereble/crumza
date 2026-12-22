import { code, note } from '../render.ts';
import type { Guide } from '../types.ts';

const TOGGLE = `
import { ThemeToggle } from './crumza/components/theme-toggle';

export function Example() {
  return <ThemeToggle aria-label="Dark mode" />;
}`;

export const darkMode: Guide = {
  slug: 'dark-mode',
  title: 'Dark mode',
  summary:
    "Every colour has a dark twin worked out from the same brand. Follow the system's mode, or set one on the page, or on any part of it.",
  snippets: [TOGGLE],
  sections: [
    {
      title: 'How it works',
      body: `<p>Every role and scale is written with <code>light-dark()</code>, so an element shows its light or dark colour by its own colour scheme. With nothing set, that is the system's. Set <code>data-mode</code> on <code>&lt;html&gt;</code> to choose:</p>
${code('<html data-mode="dark">', 'html')}
<p>There is no second palette to keep in step. A brand can give its own dark colours with the <code>-dark</code> variables, such as <code>--cz-brand-primary-dark</code>; without them, each colour is lifted to a light tone of itself.</p>`,
    },
    {
      title: 'A toggle',
      body: `<p>The theme toggle switches the page between light and dark. The new mode spreads from the button as a circle, and the choice is remembered.</p>
<div class="docs-inline-demo"><button class="cz-button cz-theme-toggle" data-variant="ghost" data-tone="neutral" data-icon type="button" aria-label="Dark mode" aria-pressed="false"><span class="cz-theme-icon" aria-hidden="true"><svg class="cz-theme-rays" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="4.5" x2="12" y2="2.2" style="--cz-index: 0"/><line x1="17.3" y1="6.7" x2="18.93" y2="5.07" style="--cz-index: 1"/><line x1="19.5" y1="12" x2="21.8" y2="12" style="--cz-index: 2"/><line x1="17.3" y1="17.3" x2="18.93" y2="18.93" style="--cz-index: 3"/><line x1="12" y1="19.5" x2="12" y2="21.8" style="--cz-index: 4"/><line x1="6.7" y1="17.3" x2="5.07" y2="18.93" style="--cz-index: 5"/><line x1="4.5" y1="12" x2="2.2" y2="12" style="--cz-index: 6"/><line x1="6.7" y1="6.7" x2="5.07" y2="5.07" style="--cz-index: 7"/></svg><span class="cz-theme-core"></span><svg class="cz-theme-stars" viewBox="0 0 24 24" aria-hidden="true"><path style="--cz-index: 0" d="M19.4 2.6Q19.4 4.6 21.4 4.6Q19.4 4.6 19.4 6.6Q19.4 4.6 17.4 4.6Q19.4 4.6 19.4 2.6Z"/><path style="--cz-index: 1" d="M21.6 8.8Q21.6 10.2 23 10.2Q21.6 10.2 21.6 11.6Q21.6 10.2 20.2 10.2Q21.6 10.2 21.6 8.8Z"/></svg></span></button></div>
${code(TOGGLE, 'tsx')}
<p>See <a href="/docs/components/theme-toggle/">Theme toggle</a> for its markup in plain HTML.</p>`,
    },
    {
      title: 'From script',
      body: `<p><code>lib/theme</code> has what the toggle uses. The toggle brings it; on its own, add it with <code>npx crumza add theme</code>.</p>
<ul class="docs-list">
  <li><code>currentMode()</code> returns <code>'light'</code> or <code>'dark'</code>: the mode set on the page, or the system's.</li>
  <li><code>setMode(mode, { x, y })</code> switches the page, revealed as a circle from a point, or at once with <code>{ instant: true }</code>, and remembers it. <code>setMode('system')</code> forgets the choice, so the page follows the system again.</li>
  <li><code>themeScript</code> is a one-line script for the head of your page. It sets the remembered mode and corners before the first paint, so the page never flashes the wrong theme.</li>
</ul>
${code("import { currentMode, setMode } from './crumza/lib/theme';\n\nawait setMode(currentMode() === 'dark' ? 'light' : 'dark', { instant: true });", 'tsx')}
${note('<p>Put <code>themeScript</code> in an inline <code>&lt;script&gt;</code> in <code>&lt;head&gt;</code>, before your stylesheet. In React, render it with <code>dangerouslySetInnerHTML</code>, and put <code>suppressHydrationWarning</code> on <code>&lt;html&gt;</code>, whose attributes it changes before React loads.</p>')}
<p>In a plain HTML page without a bundler, import from the file itself: <code>./crumza/lib/theme.js</code>.</p>`,
    },
    {
      title: 'Part of a page',
      body: `<p><code>data-mode</code> works on any element. A dark panel on a light page needs nothing more:</p>
${code('<aside data-mode="dark">\n  <button type="button" class="cz-button" data-variant="solid">Upgrade</button>\n</aside>', 'html')}`,
    },
  ],
};
