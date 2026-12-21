import { jsx, svg } from '../icons.ts';
import { stringConstant } from '../reference.ts';
import type { ComponentDoc } from '../types.ts';

// The script as lib/theme exports it, read from its source, so the line to paste can never drift from it.
const themeScript = stringConstant('lib/theme.ts', 'themeScript');
if (!themeScript) throw new Error('lib/theme.ts no longer writes themeScript as a plain string.');
const HEAD_SCRIPT = `<script>${themeScript}</script>`
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

/** The toggle's markup, every line indented by `pad`, with `extra` attributes on the button. */
const toggle = (pad = '', extra = ''): string =>
  [
    `<button type="button" class="cz-button cz-theme-toggle" data-variant="ghost" data-tone="neutral" data-icon aria-label="Dark mode" aria-pressed="false"${extra}>`,
    '  <span class="cz-theme-icon" aria-hidden="true">',
    '    <svg class="cz-theme-rays" viewBox="0 0 24 24" aria-hidden="true">',
    '      <line x1="12" y1="4.5" x2="12" y2="2.2" style="--cz-index: 0"/>',
    '      <line x1="17.3" y1="6.7" x2="18.93" y2="5.07" style="--cz-index: 1"/>',
    '      <line x1="19.5" y1="12" x2="21.8" y2="12" style="--cz-index: 2"/>',
    '      <line x1="17.3" y1="17.3" x2="18.93" y2="18.93" style="--cz-index: 3"/>',
    '      <line x1="12" y1="19.5" x2="12" y2="21.8" style="--cz-index: 4"/>',
    '      <line x1="6.7" y1="17.3" x2="5.07" y2="18.93" style="--cz-index: 5"/>',
    '      <line x1="4.5" y1="12" x2="2.2" y2="12" style="--cz-index: 6"/>',
    '      <line x1="6.7" y1="6.7" x2="5.07" y2="5.07" style="--cz-index: 7"/>',
    '    </svg>',
    '    <span class="cz-theme-core"></span>',
    '    <svg class="cz-theme-stars" viewBox="0 0 24 24" aria-hidden="true">',
    '      <path style="--cz-index: 0" d="M19.4 2.6Q19.4 4.6 21.4 4.6Q19.4 4.6 19.4 6.6Q19.4 4.6 17.4 4.6Q19.4 4.6 19.4 2.6Z"/>',
    '      <path style="--cz-index: 1" d="M21.6 8.8Q21.6 10.2 23 10.2Q21.6 10.2 21.6 11.6Q21.6 10.2 20.2 10.2Q21.6 10.2 21.6 8.8Z"/>',
    '    </svg>',
    '  </span>',
    '</button>',
  ]
    .map((line) => pad + line)
    .join('\n');

export const themeToggle: ComponentDoc = {
  slug: 'theme-toggle',
  name: 'Theme toggle',
  group: 'Actions',
  summary:
    'Switches light and dark. The sun folds in its rays and grows into a moon, and the new theme spreads from the toggle as a soft circle.',
  examples: [
    {
      description: 'Press it: the whole page switches.',
      html: `
${toggle()}`,
      react: `
import { ThemeToggle } from './crumza/components/theme-toggle';

export function Example() {
  return <ThemeToggle aria-label="Dark mode" />;
}`,
    },
    {
      title: 'In a toolbar',
      description:
        'It is a ghost icon button, so a toolbar gives it the same plate and tooltip as the buttons beside it; name it there with <code>data-tip</code>. The toolbar is its own item: <code>npx crumza add toolbar</code>.',
      html: `
<div class="cz-toolbar" data-tips>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-icon-motion="tilt" aria-label="Search" data-tip="Search">${svg('search')}</button>
  <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-icon-motion="tilt" aria-label="Notifications" data-tip="Notifications">${svg('bell')}</button>
${toggle('  ', ' data-tip="Dark mode"')}
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { ThemeToggle } from './crumza/components/theme-toggle';
import { Toolbar } from './crumza/components/toolbar';

export function Example() {
  return (
    <Toolbar>
      <Button variant="ghost" tone="neutral" icon motion="tilt" aria-label="Search" data-tip="Search">
        ${jsx('search')}
      </Button>
      <Button variant="ghost" tone="neutral" icon motion="tilt" aria-label="Notifications" data-tip="Notifications">
        ${jsx('bell')}
      </Button>
      <ThemeToggle aria-label="Dark mode" data-tip="Dark mode" />
    </Toolbar>
  );
}`,
    },
  ],
  props: [
    {
      name: 'aria-label',
      html: 'aria-label',
      values: 'Text',
      description:
        "The toggle's name, in the page's language, such as Dark mode; pressed means dark. React asks for it, since the kit has no words of its own. In HTML, write it.",
    },
    {
      name: 'pressed',
      html: '',
      values: 'true, false',
      description:
        "Dark when true, when the parent keeps the state; the page's mode follows it. Left out, the toggle reads the page's mode. In plain HTML the root's <code>data-mode</code> is the state.",
    },
    {
      name: 'onPressedChange',
      html: '',
      values: '<code>(pressed: boolean) =&gt; void</code>',
      description: 'Called with the new state when the toggle is pressed.',
    },
    {
      name: 'reveal',
      html: '',
      values: 'true, false',
      fallback: 'true',
      description:
        'The new theme spreads from the toggle as a soft circle; off, it lands at once. In plain HTML it always spreads from the toggle.',
    },
  ],
  html: [
    "The toggle follows the page's mode, the root's <code>data-mode</code> or the system's when none is set, and keeps <code>aria-pressed</code> in step however the mode changes: another toggle, a script or the system.",
    '<code>themeToggle(button)</code> wires one toggle and returns a function that undoes it, leaving the button with the <code>aria-pressed</code> it came with; <code>enhance()</code> does this for every <code>.cz-theme-toggle</code>.',
    `Paste this into the page's <code>&lt;head&gt;</code>, before the stylesheets: <code>${HEAD_SCRIPT}</code>. It sets the remembered mode and corners on <code>&lt;html&gt;</code> before the first paint. Without it, a visitor who chose dark sees the light page flash until the toggle's script runs. It is <code>themeScript</code> from <code>lib/theme</code>.`,
  ],
  keyboard: [
    ['Enter or Space', 'Switches between light and dark.'],
    ['Tab', 'Moves focus to the next control; focus shows the way hover does.'],
  ],
  accessibility: [
    'A native <code>&lt;button&gt;</code> named by its <code>aria-label</code>, such as Dark mode, with <code>aria-pressed</code> true while the page is dark.',
    'Its icon is hidden from assistive technology, so the name is the words alone.',
  ],
  notes: [
    "Every toggle on the page follows the page's mode, so several stay in step. To switch the mode from script, in React or plain HTML, call <code>setMode(mode, options)</code> from <code>lib/theme</code> with <code>'light'</code> or <code>'dark'</code>: it remembers the choice, and every toggle follows. <code>'system'</code> forgets the choice, so the page follows the system again. Pass <code>{ x, y }</code>, in viewport pixels, to spread the new theme from that point; without them it spreads from the top of the page, and <code>{ instant: true }</code> switches at once. <code>currentMode()</code> returns the mode in force.",
    "<code>themeScript</code>, also from <code>lib/theme</code>, is the inline script for the document's head. It sets the remembered mode and corners before the first paint, so the page never flashes the wrong theme.",
    "Every colour lands at once, so nothing lags behind in the old theme; only the toggle's own icon moves. The circle needs view transitions: without them, or under reduced motion, the theme switches at once.",
  ],
  mistakes: [
    'A toggle with no <code>aria-label</code> is read as just "toggle button"; name it in the page\'s language, such as Dark mode, and let <code>aria-pressed</code> say whether it is on.',
  ],
};
