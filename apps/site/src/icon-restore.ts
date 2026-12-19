import { inSet, queryWords, tally } from './icon-search';

// The icon gallery's first lines, inlined right after the field: an address restores its style, search and category
// before the first paint, so a shared set never flashes the whole field. The build bundles this file and inlines it.
const address = new URLSearchParams(location.search);
const query = (address.get('q') ?? '').trim();
const asked = address.get('category') ?? 'all';
if (address.get('style') === 'solid') {
  for (const radio of document.querySelectorAll<HTMLInputElement>('[data-icon-style][value="fill"]'))
    radio.checked = true;
  for (const drawing of document.querySelectorAll<SVGElement>('.icon-field .cz-ani, .icon-print .cz-ani'))
    drawing.dataset.variant = 'fill';
}
if (query || asked !== 'all') {
  const words = queryWords(query);
  const radio = document.querySelector<HTMLInputElement>(`[data-icon-groups] input[value="${CSS.escape(asked)}"]`);
  const category = radio ? asked : 'all';
  const field = document.querySelector<HTMLInputElement>('[data-icon-query]');
  const select = document.querySelector<HTMLSelectElement>('[data-icon-group-select]');
  if (field) field.value = query;
  if (radio) radio.checked = true;
  if (select) select.value = category;
  const cells = [...document.querySelectorAll<HTMLElement>('[data-icon-field] [data-slug]')].map((element) => ({
    element,
    keywords: element.dataset.keywords ?? '',
    group: element.dataset.group ?? '',
  }));
  for (const cell of cells) cell.element.hidden = !inSet(cell, words, category);
  const counts = tally(cells, words);
  for (const count of document.querySelectorAll<HTMLElement>('[data-icon-group-count]'))
    count.textContent = String(counts.get(count.dataset.iconGroupCount ?? '') ?? 0);
  const total = document.querySelector('[data-icon-count]');
  if (total) total.textContent = String(counts.get(category) ?? 0);
}
