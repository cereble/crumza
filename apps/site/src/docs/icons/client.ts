import { play, stop } from '../../crumza/icons/icon';
import { animate, byKeyboard, calm, reorder, SPRING, springEasing } from '../../crumza/lib/motion';
import { loadIconMotion } from '../../icon-motion';
import { matchesIcon, searchTerms } from '../../icon-search';

const choice = (host: HTMLElement): string =>
  host.querySelector<HTMLInputElement>('[data-icons-style]:checked')?.value ?? 'line';

function galleryLink(style: string, query: string): string {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (style === 'fill') params.set('style', 'solid');
  return params.size ? `/icons/?${params}` : '/icons/';
}

function remember(style: string, query: string, design = ''): void {
  const url = new URL(location.href);
  if (style === 'fill') url.searchParams.set('style', 'solid');
  else url.searchParams.delete('style');
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  url.hash = design;
  history.replaceState(history.state, '', url);
}

function initialStyle(host: HTMLElement, params: URLSearchParams): void {
  const radio = host.querySelector<HTMLInputElement>('[data-icons-style][value="fill"]');
  if (radio && params.get('style') === 'solid') {
    radio.checked = true;
    radio.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

/** Play once, then release the drawing so that a later hover can play it again. */
function demo(root: HTMLElement, params: URLSearchParams): void {
  const slug = root.dataset.iconDemo ?? '';
  const first = root.dataset.defaultDesign ?? slug;
  const choices = [...root.querySelectorAll<HTMLInputElement>('[name="icons-design"]')];
  const drawings = [...root.querySelectorAll<HTMLElement>('[data-sample]')];
  const gallery = root.querySelector<HTMLAnchorElement>('[data-gallery-link]');
  let playing: Element | null = null;
  let turn = 0;
  function replay(): void {
    const icon = root.querySelector('.docs-preview [data-sample]:not([hidden]) .cz-ani');
    if (!icon || calm(icon)) return;
    if (playing) stop(playing);
    playing = icon;
    const current = ++turn;
    play(icon);
    void Promise.allSettled(icon.getAnimations({ subtree: true }).map((animation) => animation.finished)).then(() => {
      if (turn !== current) return;
      stop(icon);
      playing = null;
    });
  }
  function show(change: boolean): void {
    const design = choices.find((option) => option.checked)?.value ?? first;
    const style = choice(root);
    const key = `${design}-${style}`;
    for (const panel of drawings) panel.hidden = panel.dataset.sample !== key;
    if (gallery) gallery.href = galleryLink(style, design === first ? slug : design);
    if (!change) return;
    remember(style, '', design === first ? '' : design);
    if (!byKeyboard()) {
      const face = root.querySelector('.docs-preview [data-sample]:not([hidden])');
      if (face) void animate(face, { opacity: [0.5, 1], scale: [0.86, 1] }, springEasing(SPRING.lively));
      replay();
    }
  }
  initialStyle(root, params);
  const selected = choices.find((option) => option.value === location.hash.slice(1));
  if (selected) {
    selected.checked = true;
    selected.dispatchEvent(new Event('change', { bubbles: true }));
  }
  show(false);
  root.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.matches('[name="icons-design"], [data-icons-style]'))
      show(true);
  });
  root.querySelector('[data-icon-replay]')?.addEventListener('click', replay);
}

/** Match in the same vocabulary as the gallery. An exact design name beats the family and its tags. */
function catalogue(all: HTMLElement, tools: HTMLElement, params: URLSearchParams): void {
  loadIconMotion(all);
  const search = tools.querySelector<HTMLInputElement>('[data-icons-search]');
  const size = tools.querySelector<HTMLInputElement>('[data-icons-size]');
  const value = tools.querySelector<HTMLElement>('[data-icons-value="size"]');
  const status = document.querySelector<HTMLElement>('[data-icons-status]');
  const gallery = document.querySelector<HTMLAnchorElement>('[data-gallery-link]');
  const groups = all.querySelector<HTMLElement>('[data-icons-categories]');
  const results = all.querySelector<HTMLElement>('[data-icons-results]');
  const empty = all.querySelector<HTMLElement>('[data-icons-empty]');
  if (!search || !groups || !results || !empty) return;
  const sections = [...groups.querySelectorAll<HTMLElement>('.icons-grid')].map((grid) => ({
    grid,
    tiles: [...grid.querySelectorAll<HTMLAnchorElement>('[data-icons-tile]')],
  }));
  const tiles = sections
    .flatMap((section) => section.tiles)
    .map((link) => ({
      link,
      href: link.getAttribute('href') ?? '',
      svg: link.querySelector('.cz-ani'),
      names: [link.dataset.iconsTile ?? '', link.textContent ?? '', link.title].map((name) =>
        searchTerms(name).join(' '),
      ),
      keywords: link.dataset.keywords ?? '',
    }));
  // Only the designs on screen take part in the style change, even for a large family.
  const visible = new Set<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
  });
  for (const tile of tiles) if (tile.svg) observer.observe(tile.svg);
  const filter = (input: boolean): void => {
    const raw = search.value.trim();
    const words = searchTerms(raw.replace(/^icon-/i, ''));
    const key = words.join(' ');
    const rank = (names: string[]): number =>
      names.includes(key) ? 0 : names.some((name) => name.startsWith(key)) ? 1 : 2;
    const matches = key
      ? tiles.filter((tile) => matchesIcon(tile.keywords, words)).sort((a, b) => rank(a.names) - rank(b.names))
      : tiles;
    const arrange = (): void => {
      if (key) results.replaceChildren(...matches.map((tile) => tile.link));
      else if (groups.hidden) for (const section of sections) section.grid.replaceChildren(...section.tiles);
      groups.hidden = !!key;
      results.hidden = !key || !matches.length;
      empty.hidden = !!matches.length;
    };
    if (input && !byKeyboard() && !calm(all) && !results.hidden && key) {
      void reorder(
        matches.slice(0, 32).map((tile) => tile.link),
        arrange,
      );
    } else arrange();
    if (status) status.textContent = `${matches.length} ${matches.length === 1 ? 'design' : 'designs'}`;
    if (gallery) gallery.href = galleryLink(choice(tools), raw);
    if (input) {
      remember(choice(tools), raw);
      if (all.getBoundingClientRect().top < 0) tools.scrollIntoView({ block: 'start' });
    }
  };
  const applySize = (): void => {
    if (!size) return;
    all.style.setProperty('--cz-ani-size', `${size.value}px`);
    if (value) value.textContent = `${size.value} px`;
    size.setAttribute('aria-valuetext', `${size.value} pixels`);
  };
  const style = (change: boolean): void => {
    const variant = choice(tools);
    for (const tile of tiles) {
      if (variant === 'fill') {
        tile.svg?.setAttribute('data-variant', 'fill');
        tile.link.href = tile.href.replace(/(?=#|$)/, '?style=solid');
      } else {
        tile.svg?.removeAttribute('data-variant');
        tile.link.href = tile.href;
      }
    }
    if (gallery) gallery.href = galleryLink(variant, search.value.trim());
    if (!change) return;
    remember(variant, search.value.trim());
    if (byKeyboard() || calm(all)) return;
    let i = 0;
    for (const drawing of visible) {
      void animate(drawing, { scale: [0.82, 1] }, { ...springEasing(SPRING.lively), delay: Math.min(i++, 16) * 7 });
    }
  };
  search.value = params.get('q') ?? search.value;
  initialStyle(tools, params);
  if (choice(tools) === 'fill') style(false);
  applySize();
  filter(false);
  search.addEventListener('input', () => filter(true));
  size?.addEventListener('input', applySize);
  tools.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.matches('[data-icons-style]')) style(true);
  });
  empty.querySelector('[data-icons-reset]')?.addEventListener('click', () => {
    search.value = '';
    filter(true);
    search.focus();
  });
}

export function icons(): void {
  const stage = document.querySelector<HTMLElement>('[data-icon-demo]');
  const all = document.querySelector<HTMLElement>('[data-icons-all]');
  const tools = document.querySelector<HTMLElement>('[data-icons-tools]');
  if (stage) demo(stage, new URLSearchParams(location.search));
  if (all && tools) catalogue(all, tools, new URLSearchParams(location.search));
}
