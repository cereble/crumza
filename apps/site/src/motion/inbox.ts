import { byKeyboard, calm, reorder, SPRING, springEasing, transitionPanel } from '../crumza/lib/motion';

export function mailDemo(root: HTMLElement) {
  const rows = [...root.querySelectorAll<HTMLButtonElement>('.mail-row')];
  const letters = [...root.querySelectorAll<HTMLElement>('.letter')];
  const back = root.querySelector<HTMLButtonElement>('.mail-back');
  const search = root.querySelector<HTMLInputElement>('input[type="search"]');
  const toggle = root.querySelector<HTMLButtonElement>('[aria-controls="mail-query"]');
  const list = root.querySelector<HTMLElement>('.mail-list');
  const reader = root.querySelector<HTMLElement>('.mail-reader');
  if (!toggle || !search || !list || !reader || !back) return;
  let current = 0;
  const narrow = matchMedia('(max-width: 819.98px)');
  const select = (next: number, open = false) => {
    const step = next - current;
    current = next;
    if (open && narrow.matches) {
      root.setAttribute('data-reading', '');
      back.focus({ preventScroll: true });
    }
    for (const [i, row] of rows.entries()) {
      row.setAttribute('aria-pressed', String(i === next));
      const letter = letters[i];
      if (letter) letter.hidden = i !== next;
    }
    for (const empty of root.querySelectorAll<HTMLElement>('.mail-none')) empty.hidden = next >= 0;
    const shown = letters[next];
    if (step || open) reader.scrollTop = 0;
    if (shown && (step || open)) transitionPanel(shown, step || 1);
  };
  const filter = () => {
    const key = root.querySelector<HTMLInputElement>('.mail-filter input:checked')?.value;
    const query = search.value.trim().toLowerCase();
    const previous = rows[current];
    const recoverFocus = reader.contains(document.activeElement);
    const added: HTMLElement[] = [];
    void reorder(rows, () => {
      for (const row of rows) {
        const visible =
          (key === 'all' || row.hasAttribute(`data-${key}`)) && row.textContent?.toLowerCase().includes(query);
        if (row.hidden && visible) added.push(row);
        row.hidden = !visible;
      }
      list.scrollTop = 0;
    });
    if (!calm(root) && !byKeyboard()) {
      for (const [i, row] of added.entries()) {
        row.animate(
          { opacity: [0, 1], translate: ['0 10px', '0 0'] },
          { ...springEasing(SPRING.snappy), delay: i * 30, fill: 'backwards' },
        );
      }
    }
    if (!previous || previous.hidden) {
      select(rows.findIndex((row) => !row.hidden));
      root.removeAttribute('data-reading');
      if (recoverFocus) (rows[current] ?? toggle).focus({ preventScroll: true });
    }
  };
  for (const [i, row] of rows.entries()) {
    row.addEventListener('click', () => select(i, true));
    const letter = letters[i];
    const flag = letter?.querySelector<HTMLButtonElement>('[data-flag]');
    flag?.addEventListener('click', () => {
      flag.setAttribute('aria-pressed', String(row.toggleAttribute('data-flagged')));
      filter();
    });
    const read = letter?.querySelector<HTMLButtonElement>('[data-read]');
    read?.addEventListener('click', () => {
      const unread = row.toggleAttribute('data-unread');
      if (unread && !row.querySelector('.cz-count')) {
        const count = document.createElement('span');
        count.className = 'cz-count';
        count.textContent = '1';
        row.querySelector('.mail-line:nth-child(2)')?.append(count);
      }
      read.textContent = unread ? 'Mark as read' : 'Mark as unread';
      filter();
    });
  }
  back.addEventListener('click', () => {
    root.removeAttribute('data-reading');
    rows[current]?.focus({ preventScroll: true });
    transitionPanel(list, -1);
  });
  narrow.addEventListener('change', () => root.removeAttribute('data-reading'));
  root.querySelector('.mail-filter')?.addEventListener('change', filter);
  search.addEventListener('input', filter);
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !search.value) toggle.click();
  });
  toggle.addEventListener('click', () => {
    search.hidden = !search.hidden;
    toggle.setAttribute('aria-expanded', String(!search.hidden));
    if (search.hidden) {
      search.value = '';
      filter();
      toggle.focus({ preventScroll: true });
    } else {
      search.focus({ preventScroll: true });
      transitionPanel(search);
    }
  });
}
