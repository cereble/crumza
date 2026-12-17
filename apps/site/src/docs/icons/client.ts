// The icons index's own behaviour: the search filters the tiles, and the tools set the style, the size and the stroke
// of every tile at once. The icons play by CSS alone.
export function icons(): void {
  const all = document.querySelector<HTMLElement>('[data-icons-all]');
  const tools = document.querySelector<HTMLElement>('[data-icons-tools]');
  if (!all || !tools) return;

  // Search: a tile stays when its name or one of its tags holds every word typed; a group with none left goes too.
  const search = tools.querySelector<HTMLInputElement>('[data-icons-search]');
  const empty = all.querySelector<HTMLElement>('[data-icons-empty]');
  const filter = (): void => {
    const words = (search?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const group of all.querySelectorAll<HTMLElement>('[data-icons-group]')) {
      let inGroup = 0;
      for (const tile of group.querySelectorAll<HTMLElement>('[data-icons-tile]')) {
        const keywords = tile.dataset.keywords ?? '';
        const match = words.every((word) => keywords.includes(word));
        tile.hidden = !match;
        if (match) inGroup++;
      }
      group.hidden = inGroup === 0;
      shown += inGroup;
    }
    if (empty) empty.hidden = shown > 0;
  };
  search?.addEventListener('input', filter);
  filter();

  // The size and the stroke are set once on the grid, and every icon in it follows; the style is each icon's own.
  const value = (name: string): HTMLElement | null => tools.querySelector(`[data-icons-value="${name}"]`);
  const apply = (): void => {
    const style = tools.querySelector<HTMLInputElement>('[data-icons-style]:checked')?.value ?? 'line';
    const size = tools.querySelector<HTMLInputElement>('[data-icons-size]')?.value ?? '32';
    const stroke = tools.querySelector<HTMLInputElement>('[data-icons-stroke]')?.value ?? '1.5';
    for (const icon of all.querySelectorAll('.cz-ani')) {
      if (style === 'fill') icon.setAttribute('data-variant', 'fill');
      else icon.removeAttribute('data-variant');
    }
    all.style.setProperty('--cz-ani-size', `${size}px`);
    all.style.setProperty('--cz-ani-stroke', stroke);
    const sizeValue = value('size');
    const strokeValue = value('stroke');
    if (sizeValue) sizeValue.textContent = `${size} px`;
    if (strokeValue) strokeValue.textContent = stroke;
  };
  tools.addEventListener('input', apply);
  tools.addEventListener('change', apply);
  apply();
}
