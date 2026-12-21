import { animate, byKeyboard, calm, glide, SPRING, springEasing, transitionPanel } from '../crumza/lib/motion';
import { currentMode } from '../crumza/lib/theme';
import { choices } from '../motion/choices';
import { illustrate } from './illustrate';

function catalog(grid: HTMLElement): void {
  const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const field = document.querySelector<HTMLInputElement>('.catalog-query input');
  const reset = document.querySelector<HTMLButtonElement>('[data-reset-filter]');
  const count = document.querySelector<HTMLElement>('[data-count]');
  const strip = document.querySelector<HTMLElement>('.catalog-filters');
  if (!strip || !field || !count || !reset) return;
  // Fade only the edge that has more choices beyond it. Keep the first
  // and last label readable when the strip has reached either end.
  const fade = () => {
    const rtl = getComputedStyle(strip).direction === 'rtl';
    const start = Math.abs(strip.scrollLeft) > 1;
    const end = strip.scrollWidth - strip.clientWidth - Math.abs(strip.scrollLeft) > 1;
    strip.toggleAttribute('data-fade-left', rtl ? end : start);
    strip.toggleAttribute('data-fade-right', rtl ? start : end);
  };
  strip.addEventListener('scroll', fade, { passive: true });
  new ResizeObserver(fade).observe(strip);
  const items = [...grid.querySelectorAll<HTMLElement>('[data-item]')];
  for (const item of items) illustrate(item);
  const empty = reset.parentElement;
  const categories = [...filters].map((button) => button.dataset.filter);
  let selected = 'all';
  const indicate = choices(strip, (value) => {
    if (selected === value) return;
    selected = value;
    filter();
  });

  const filter = (write = true) => {
    if (write && strip.parentElement) {
      const gap = grid.getBoundingClientRect().top - strip.parentElement.getBoundingClientRect().bottom;
      if (gap < -1) window.scrollBy({ top: gap - 12, behavior: 'instant' });
    }
    const words = field.value.toLowerCase().trim().split(/\s+/);
    let found = 0;
    const moving = write && !calm(grid) && !byKeyboard();
    const before = moving ? items.map((item) => item.getBoundingClientRect()) : [];
    indicate(selected, !write);
    for (const item of items) {
      // Desktop is a mark across the groups: a desktop part answers to it and to its own group.
      const desktop = 'desktop' in item.dataset;
      const content =
        `${item.dataset.item} ${item.querySelector('.catalog-caption')?.textContent} ${item.dataset.group}${desktop ? ' desktop' : ''}`.toLowerCase();
      const chosen = selected === 'all' || item.dataset.group === selected || (selected === 'desktop' && desktop);
      item.hidden = !chosen || !words.every((word) => content.includes(word));
      if (!item.hidden) found++;
    }
    count.textContent = `${found} component${found === 1 ? '' : 's'}`;
    if (empty) empty.hidden = found > 0;
    if (moving) {
      for (const item of items) for (const animation of item.getAnimations()) animation.cancel();
      const after = items.map((item) => item.getBoundingClientRect());
      let entering = 0;
      items.forEach((item, i) => {
        const from = before[i],
          to = after[i];
        if (!from || !to || item.hidden || to.top > innerHeight || to.bottom < 0) return;
        if (from.width && Math.abs(to.top - from.top) < innerHeight * 0.65) {
          void animate(
            item,
            { translate: [`${from.left - to.left}px ${from.top - to.top}px`, '0 0'] },
            springEasing(SPRING.smooth),
          );
        } else
          void animate(
            item,
            { opacity: [0, 1], scale: [0.9, 1], translate: ['0 32px', '0 0'] },
            { ...springEasing(SPRING.smooth), delay: Math.min(entering++, 6) * 28, fill: 'backwards' },
          );
      });
    }
    if (write) {
      const url = new URL(location.href);
      url.hash = selected === 'all' ? '' : selected;
      if (field.value) url.searchParams.set('q', field.value);
      else url.searchParams.delete('q');
      history.replaceState(null, '', url);
    }
  };
  const restore = () => {
    const url = new URL(location.href);
    const hash = url.hash.slice(1);
    selected = categories.includes(hash) ? hash : 'all';
    field.value = url.searchParams.get('q') ?? '';
    filter(false);
  };
  restore();
  window.addEventListener('hashchange', restore);
  field.addEventListener('input', () => filter());
  reset.addEventListener('click', () => {
    selected = 'all';
    field.value = '';
    filter();
    field.focus();
  });
}

export function explore(): void {
  const grid = document.querySelector<HTMLElement>('.catalog-grid');
  if (grid) catalog(grid);
  const nav = document.querySelector<HTMLElement>('.docs-side .docs-nav');
  if (nav) {
    const current = nav.querySelector<HTMLElement>('[aria-current]');
    if (current && nav.parentElement && current.offsetTop > nav.parentElement.clientHeight - 80) {
      nav.parentElement.scrollTop = current.offsetTop - nav.parentElement.clientHeight * 0.34;
    }
    glide(nav, { items: '.docs-nav-link' });
  }

  for (const shell of document.querySelectorAll<HTMLElement>('.docs-preview .cz-app[data-contained]'))
    previewNavigation(shell);

  const syncPreviews = () => {
    const mode = currentMode() === 'dark' ? 'light' : 'dark';
    for (const preview of document.querySelectorAll<HTMLElement>('.docs-preview[data-mode]'))
      preview.dataset.mode = mode;
  };
  new MutationObserver(syncPreviews).observe(document.documentElement, { attributeFilter: ['data-mode'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncPreviews);

  for (const frame of document.querySelectorAll<HTMLElement>('.docs-frame')) {
    const preview = frame.querySelector<HTMLElement>('.docs-preview');
    if (!preview) continue;
    frame.querySelector('[data-size-choice]')?.addEventListener('change', (event) => {
      if (event.target instanceof HTMLInputElement) {
        preview.dataset.czDensity = event.target.value;
        if (!byKeyboard())
          void animate(
            preview.querySelector('.docs-preview-inner') ?? preview,
            { scale: [0.96, 1] },
            springEasing(SPRING.lively),
          );
      }
    });
    const mode = frame.querySelector<HTMLButtonElement>('[data-invert]');
    mode?.addEventListener('click', () => {
      if (preview.dataset.mode) delete preview.dataset.mode;
      else preview.dataset.mode = currentMode() === 'dark' ? 'light' : 'dark';
      mode.setAttribute('aria-pressed', String(!!preview.dataset.mode));
      transitionPanel(preview.querySelector('.docs-preview-inner') ?? preview, preview.dataset.mode ? 1 : -1);
    });
    const expand = frame.querySelector<HTMLButtonElement>('[data-expand]');
    expand?.addEventListener('click', () => {
      const expanded = expand.getAttribute('aria-expanded') === 'true';
      expand.setAttribute('aria-expanded', String(!expanded));
      expand.querySelector('span')?.replaceChildren(expanded ? 'Show code' : 'Hide code');
    });
  }
}

// Change views inside a contained app without navigating away from its documentation.
function previewNavigation(shell: HTMLElement): void {
  const links = [...shell.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const title = shell.querySelector<HTMLElement>('.cz-topbar-title');
  const main = shell.querySelector<HTMLElement>('.cz-main');
  if (!main || !title) return;
  const initial = links.find((link) => link.getAttribute('aria-current') === 'page');
  const contents = [...main.childNodes];
  const previous = title.textContent;
  title.setAttribute('aria-live', 'polite');
  const pages: Record<string, string> = {
    home: 'Your recent projects and shared files.',
    boards: 'Field report, launch plan and design review.',
    inbox: 'Two new comments on the launch plan.',
    projects: 'Field report and launch plan.',
    'launch-plan': 'Mira Kale updated the launch checklist this morning.',
    members: 'Asha Rao, Jon Silva, Mira Kale and Dev Iyer.',
    account: 'Asha Rao, workspace owner.',
    general: 'Announcements for everyone in Harbor.',
    design: 'The team shared three new interface sketches.',
    settings: 'Workspace preferences and notifications.',
  };
  let selected = initial;
  for (const link of links)
    link.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        event.button !== 0
      )
        return;
      event.preventDefault();
      if (link.hash === selected?.hash) return;
      const step = links.indexOf(link) - (selected ? links.indexOf(selected) : 0);
      selected = link;
      for (const item of links) {
        if (item.hash === link.hash) item.setAttribute('aria-current', 'page');
        else if (item.hash === '#projects' && ['#field-report', '#launch-plan'].includes(link.hash))
          item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      }
      if (link.hash === initial?.hash) {
        main.replaceChildren(...contents);
        title.textContent = previous;
      } else {
        title.textContent = link.querySelector('.cz-nav-label,span:last-child')?.textContent ?? link.textContent;
        if (link.hash === '#search') {
          const input = document.createElement('input');
          input.type = 'search';
          input.className = 'cz-input';
          input.placeholder = 'Search files';
          input.setAttribute('aria-label', 'Search files');
          const list = document.createElement('p');
          const results = () => {
            list.textContent =
              ['Field report', 'Launch plan', 'Design review']
                .filter((name) => name.toLowerCase().includes(input.value.toLowerCase()))
                .join(', ') || 'No matching files';
          };
          input.addEventListener('input', results);
          results();
          main.replaceChildren(input, list);
        } else {
          const note = document.createElement('p');
          note.textContent = pages[link.hash.slice(1)] ?? previous;
          main.replaceChildren(note);
        }
      }
      transitionPanel(main, step);
    });
}
