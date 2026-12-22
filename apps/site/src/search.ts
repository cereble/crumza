import type { SelectDetail } from './crumza/lib/dom';
import { isShortcut } from './crumza/lib/keys';
import type { SearchIndex } from './docs/layout';
import { happened } from './visits';

// The site's search, opened with ⌘K or Ctrl+K anywhere or from the bar's button. The page carries only its empty
// shell, in a template; the pages it lists come from /search.json the first time someone may want them (a pointer on
// the button, focus, a press, the shortcut), and the palette is put in the page then, where enhance() wires it.
const ID = 'docs-search';
const SVG = 'http://www.w3.org/2000/svg';

let mounting: Promise<HTMLDialogElement | null> | null = null;

const glyph = (name: string): SVGSVGElement => {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'cz-icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG, 'use');
  use.setAttribute('href', `#${name}`);
  svg.append(use);
  return svg;
};

/** The palette with every page in it, from the shell and the index. Text goes in as text, never as markup. */
function draw(shell: HTMLTemplateElement, index: SearchIndex): HTMLDialogElement | null {
  const dialog = shell.content.firstElementChild?.cloneNode(true);
  if (!(dialog instanceof HTMLDialogElement)) return null;
  const list = dialog.querySelector('.cz-command-list');
  if (!list) return null;
  index.groups.forEach((group, i) => {
    const box = document.createElement('div');
    box.className = 'cz-command-group';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-labelledby', `${ID}-${i}`);
    const heading = document.createElement('div');
    heading.className = 'cz-command-heading';
    heading.id = `${ID}-${i}`;
    heading.textContent = group.name;
    box.append(heading);
    for (const page of group.pages) {
      const item = document.createElement('div');
      item.className = 'cz-command-item';
      item.dataset.value = page.href;
      item.dataset.keywords = page.keywords;
      item.append(glyph(group.icon), page.title);
      box.append(item);
    }
    list.insertBefore(box, list.querySelector('.cz-command-empty'));
  });
  const typed = (): string => dialog.querySelector('input')?.value.trim().toLowerCase() ?? '';
  // Choosing a page goes there.
  dialog.addEventListener('cz:select', (event) => {
    const { value } = (event as CustomEvent<SelectDetail>).detail;
    if (typed()) happened('search', typed());
    if (value.startsWith('/')) location.href = value;
  });
  // Words nothing matched say which page is missing.
  dialog.addEventListener('close', () => {
    const none = dialog.querySelector('.cz-command-empty:not([hidden])');
    if (none && typed().length > 2) happened('search', typed(), 0);
  });
  return dialog;
}

/** Fetches the index and puts the palette in the page, once. A failed fetch is asked again next time. */
function mount(shell: HTMLTemplateElement): Promise<HTMLDialogElement | null> {
  mounting ??= fetch('/search.json')
    .then((response) => (response.ok ? (response.json() as Promise<SearchIndex>) : null))
    .catch(() => null)
    .then((index) => {
      const dialog = index && draw(shell, index);
      if (!dialog) {
        mounting = null;
        return null;
      }
      shell.after(dialog);
      return dialog;
    });
  return mounting;
}

/** Opens the palette as its own command would, from the button pressed or, for the shortcut, from nowhere. */
const open = (dialog: HTMLDialogElement, source: Element | null): void => {
  // enhance() wires a part added to the page as soon as the browser reports it, before this runs.
  dialog.dispatchEvent(Object.assign(new Event('command', { cancelable: true }), { command: 'show-modal', source }));
};

export function search(): void {
  const shell = document.querySelector<HTMLTemplateElement>(`template[data-search="${ID}"]`);
  if (!shell) return;
  const interest = (event: Event): void => {
    if (event.target instanceof Element && event.target.closest(`[commandfor="${ID}"]`)) void mount(shell);
  };
  document.addEventListener('pointerover', interest);
  document.addEventListener('focusin', interest);
  // A press before the palette is in the page opens it once it is; after that, the button's own command does.
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest(`[commandfor="${ID}"]`) : null;
    if (!button || document.getElementById(ID)) return;
    void mount(shell).then((dialog) => dialog && open(dialog, button));
  });
  // The shortcut is the site search's on every page, ahead of any palette a page shows as an example, as when the
  // search was in the page from the start: the palette's own handler leaves a press marked as taken alone.
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.defaultPrevented || !isShortcut(event, 'k')) return;
      event.preventDefault();
      const shown = document.getElementById(ID);
      if (shown instanceof HTMLDialogElement && shown.open) {
        shown.dispatchEvent(new Event('cancel', { cancelable: true }));
        return;
      }
      void mount(shell).then((dialog) => dialog && open(dialog, null));
    },
    { capture: true },
  );
}
