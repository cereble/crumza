import { toaster } from '../crumza/components/toaster';
import type { SelectDetail } from '../crumza/lib/dom';
import { highlight } from './highlight';

// The two choices a visitor makes once for the whole site: React or HTML, and a package manager. Each is kept on the
// root (data-code-for, data-pm), set before the first paint by the page's boot script, and remembered.
const CHOICES = [
  { input: '[data-framework-choice]', key: 'crumza-framework', field: 'codeFor', fallback: 'react' },
  { input: '[data-pm-choice]', key: 'crumza-pm', field: 'pm', fallback: 'npm' },
] as const;

/** Before the kit is wired: every choice on the page starts on the visitor's own, so the gliding plates land on it. */
export function docsBefore(): void {
  for (const choice of CHOICES) {
    const value = document.documentElement.dataset[choice.field] ?? choice.fallback;
    for (const input of document.querySelectorAll<HTMLInputElement>(choice.input))
      input.checked = input.value === value;
  }
}

/** The docs' own behaviour: the code choice, copying, the contents, search and the example triggers. */
export function docs(): void {
  const root = document.documentElement;

  // One choice of each for every block on the site, remembered: picking it in one block turns every other block too.
  let echoing = false;
  document.addEventListener('change', (event) => {
    const picked = event.target;
    if (echoing || !(picked instanceof HTMLInputElement)) return;
    const choice = CHOICES.find((each) => picked.matches(each.input));
    if (!choice) return;
    root.dataset[choice.field] = picked.value;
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
    void navigator.clipboard?.writeText(text).then(() => {
      button.setAttribute('data-copied', '');
      const label = button.getAttribute('aria-label') ?? 'Copy code';
      button.setAttribute('aria-label', 'Copied');
      window.setTimeout(() => {
        button.removeAttribute('data-copied');
        button.setAttribute('aria-label', label);
      }, 1400);
    });
  });

  // On this page: the section in view is the one in ink.
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.docs-toc-link')];
  const headings = links
    .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    .filter((heading): heading is HTMLElement => heading !== null);
  if (headings.length > 0) {
    const mark = (): void => {
      const line = innerHeight * 0.3;
      let current = headings[0];
      for (const heading of headings) if (heading.getBoundingClientRect().top <= line) current = heading;
      for (const link of links) link.toggleAttribute('aria-current', link.hash === `#${current?.id}`);
      for (const link of links) if (link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'true');
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // Search: choosing a page goes there.
  document.getElementById('docs-search')?.addEventListener('cz:select', (event) => {
    const { value } = (event as CustomEvent<SelectDetail>).detail;
    if (value.startsWith('/')) location.href = value;
  });

  // Theming's live demo: a look brands the stage alone, and its CSS shows under it.
  const demo = document.querySelector<HTMLElement>('[data-brand-demo]');
  const stage = demo?.querySelector<HTMLElement>('[data-brand-stage]');
  const shown = demo?.querySelector<HTMLElement>('[data-brand-code] code');
  if (demo && stage && shown) {
    const plainCss = shown.textContent ?? '';
    const follow = ['paper', 'ink', 'primary-dark', 'paper-dark', 'ink-dark'];
    for (const pick of demo.querySelectorAll<HTMLElement>('[data-brand-pick]')) {
      pick.addEventListener('click', () => {
        for (const other of demo.querySelectorAll('[data-brand-pick]')) {
          other.setAttribute('aria-checked', String(other === pick));
        }
        const value = pick.dataset.brandPick ?? 'plain';
        if (value === 'plain') {
          stage.style.removeProperty('--cz-brand-primary');
          for (const name of follow) stage.style.removeProperty(`--cz-brand-${name}`);
          shown.innerHTML = highlight(plainCss, 'css');
          return;
        }
        // One colour, and the paper, the ink and dark mode follow it, as a theme.css with one line does.
        stage.style.setProperty('--cz-brand-primary', value);
        for (const name of follow) stage.style.setProperty(`--cz-brand-${name}`, 'initial');
        shown.innerHTML = highlight(`:root {\n  --cz-brand-primary: ${value};\n}`, 'css');
      });
    }
  }

  // Examples that show a toast: a button with data-toast, and data-toast-action for an undo.
  const list = document.querySelector<HTMLElement>('.cz-toaster');
  const triggers = document.querySelectorAll<HTMLElement>('[data-toast]');
  if (list && triggers.length > 0) {
    const toasts = toaster(list);
    for (const trigger of triggers) {
      trigger.addEventListener('click', () => {
        const action = trigger.dataset.toastAction;
        toasts.add(trigger.dataset.toast ?? '', action ? { action, onAction: () => toasts.add('Restored') } : {});
      });
    }
  }
}
