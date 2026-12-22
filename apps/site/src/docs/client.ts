import { platform } from '../crumza/components/titlebar';
import { toaster } from '../crumza/components/toaster';
import { announce } from '../crumza/lib/announce';
import { toClipboard } from '../crumza/lib/dom';
import { glide, transitionPanel } from '../crumza/lib/motion';
import { choices } from '../motion/choices';
import { copied } from '../visits';
import { explore } from './explore';
import { highlight } from './highlight';

// The two choices a visitor makes once for the whole site: React or HTML, and a package manager. Each is kept on the
// root (data-code-for, data-pm), set before the first paint by the page's boot script, and remembered.
const CHOICES = [
  { input: '[data-framework-choice]', key: 'crumza-framework', field: 'codeFor', fallback: 'html' },
  { input: '[data-pm-choice]', key: 'crumza-pm', field: 'pm', fallback: 'npm' },
] as const;

/**
 * Before the kit is wired: every choice on the page starts on the visitor's own, so the gliding plates land on it, and
 * a keycap for the command key names the key this keyboard has.
 */
export function docsBefore(): void {
  if (platform() !== 'mac') {
    for (const key of document.querySelectorAll<HTMLElement>('.cz-kbd[data-mod]')) {
      key.dataset.key = 'Control';
      key.textContent = 'Ctrl';
    }
  }
  for (const choice of CHOICES) {
    const value = document.documentElement.dataset[choice.field] ?? choice.fallback;
    for (const input of document.querySelectorAll<HTMLInputElement>(choice.input))
      input.checked = input.value === value;
  }
}

/** The docs' own behaviour: the code choice, copying, the contents, search and the example triggers. */
export function docs(): void {
  const root = document.documentElement;
  explore();

  // The side navigation is drawn once, in the side column. Where the column does not fit, the phone's menu sheet takes
  // it, so the sheet lists the same pages without a second copy in every page.
  const nav = document.querySelector<HTMLElement>('.docs-side .docs-nav');
  const side = nav?.parentElement;
  const sheet = document.querySelector<HTMLElement>('.docs-menu .cz-sheet-body');
  if (nav && side && sheet) {
    const narrow = matchMedia('(max-width: 959.98px)');
    const place = (): void => {
      const home = narrow.matches ? sheet : side;
      if (nav.parentElement !== home) home.append(nav);
    };
    place();
    narrow.addEventListener('change', place);
  }

  // One choice of each for every block on the site, remembered: picking it in one block turns every other block too.
  let echoing = false;
  document.addEventListener('change', (event) => {
    const picked = event.target;
    if (echoing || !(picked instanceof HTMLInputElement)) return;
    const choice = CHOICES.find((each) => picked.matches(each.input));
    if (!choice) return;
    const values = [
      ...new Set([...document.querySelectorAll<HTMLInputElement>(choice.input)].map((input) => input.value)),
    ];
    const step = values.indexOf(picked.value) - values.indexOf(root.dataset[choice.field] ?? choice.fallback);
    root.dataset[choice.field] = picked.value;
    for (const panel of document.querySelectorAll('.docs-code .docs-pre')) {
      if (!panel.closest('.docs-code')?.querySelector(choice.input)) continue;
      const rect = panel.getBoundingClientRect();
      if (rect.height && rect.bottom > 0 && rect.top < innerHeight) transitionPanel(panel, step);
    }
    try {
      localStorage.setItem(choice.key, picked.value);
    } catch {
      // The choice still holds on this page.
    }
    echoing = true;
    for (const input of document.querySelectorAll<HTMLInputElement>(choice.input)) {
      if (input === picked || input.value !== picked.value || input.checked) continue;
      input.checked = true;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    echoing = false;
  });

  // Copy the code beside the button: the panel on show, when there are two.
  document.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>('.docs-copy');
    const block = button?.closest('.docs-code');
    if (!button || !block) return;
    const panels = [...block.querySelectorAll<HTMLElement>('.docs-pre')];
    const shown = panels.find((panel) => panel.offsetParent !== null) ?? panels[0];
    const text = shown?.textContent ?? '';
    if (button.hasAttribute('data-copied')) return;
    void toClipboard(text).then((ok) => {
      if (!ok) {
        // A browser that refuses the clipboard leaves the code selected, ready for a copy by hand.
        if (shown) getSelection()?.selectAllChildren(shown);
        announce('Could not copy. The code is selected.');
        return;
      }
      announce('Copied');
      copied(text, shown?.dataset.lang);
      button.setAttribute('data-copied', '');
      window.setTimeout(() => button.removeAttribute('data-copied'), 1400);
    });
  });

  // On this page: the section in view is the one in ink, and a long list scrolls to keep it in sight.
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.docs-toc-link')];
  const headings = links
    .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    .filter((heading): heading is HTMLElement => heading !== null);
  if (headings.length > 0) {
    const toc = links[0]?.parentElement;
    const plate = toc && glide(toc, { items: '.docs-toc-link', selected: () => toc.querySelector('[aria-current]') });
    let active = '';
    const mark = (): void => {
      const line = innerHeight * 0.3;
      let current = headings[0];
      for (const heading of headings) if (heading.getBoundingClientRect().top <= line) current = heading;
      if (!current || current.id === active) return;
      active = current.id;
      for (const link of links) {
        if (link.hash === `#${active}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
      plate?.select();
      const now = links.find((link) => link.hash === `#${active}`);
      if (!toc || !now) return;
      const box = toc.getBoundingClientRect();
      const row = now.getBoundingClientRect();
      if (row.top < box.top + 8) toc.scrollTop -= box.top + 8 - row.top;
      else if (row.bottom > box.bottom - 8) toc.scrollTop += row.bottom - (box.bottom - 8);
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // Theming's live demo: a look brands the stage alone, and its CSS shows under it.
  const demo = document.querySelector<HTMLElement>('[data-brand-demo]');
  const stage = demo?.querySelector<HTMLElement>('[data-brand-stage]');
  const shown = demo?.querySelector<HTMLElement>('[data-brand-code] code');
  if (demo && stage && shown) {
    const plainCss = shown.textContent ?? '';
    const plainStyle = stage.style.cssText;
    const follow = ['danger', 'paper', 'ink', 'primary-dark', 'paper-dark', 'ink-dark'];
    const strip = demo.querySelector<HTMLElement>('.docs-brand-picks');
    if (strip) {
      const options = [...strip.querySelectorAll('button')].map((button) => button.value);
      let index = 0;
      const select = choices(strip, (value) => {
        const step = options.indexOf(value) - index;
        if (!step) return;
        index += step;
        select(value);
        if (value === 'plain') {
          stage.style.cssText = plainStyle;
          shown.innerHTML = highlight(plainCss, 'css');
        } else {
          stage.style.setProperty('--cz-brand-primary', value);
          for (const name of follow) stage.style.setProperty(`--cz-brand-${name}`, 'initial');
          shown.innerHTML = highlight(`:root {\n  --cz-brand-primary: ${value};\n}`, 'css');
        }
        transitionPanel(stage.firstElementChild ?? stage, step);
        transitionPanel(shown.closest('pre') ?? shown, step);
      });
      select('plain', true);
    }
  }

  // The spreadsheet example's status bar: the sum and the count of the selection, from the values cz:select carries.
  for (const bar of document.querySelectorAll<HTMLElement>('[data-docs-selection]')) {
    const sheet = document.getElementById(bar.dataset.docsSelection ?? '');
    const [sum, count] = bar.querySelectorAll('output');
    sheet?.addEventListener('cz:select', (event) => {
      if (event.target !== sheet || !(event instanceof CustomEvent) || !sum || !count) return;
      const { values } = event.detail as { values: readonly (readonly (number | string)[])[] };
      const cells = values.flat().filter((value) => value !== '');
      const numbers = cells.filter((value): value is number => typeof value === 'number');
      sum.value = numbers.reduce((total, n) => total + n, 0).toLocaleString(root.lang);
      count.value = String(cells.length);
    });
  }

  // enhance() wires every button with data-toast. An example whose toast offers an undo answers it here.
  const list = document.querySelector<HTMLElement>('.cz-toaster');
  if (list) document.addEventListener('cz:toast-action', () => toaster(list).add('Restored'));
}
