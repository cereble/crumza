import { announce } from '../lib/announce.ts';
import { closest, emit, label, reveal, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing, typesText } from '../lib/keys.ts';
import { byKeyboard, byTouch, calm, type Disposer, dragHold, swallowClick } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { collapse, expand } from '../lib/motion/layout.ts';
import { SPRING, Spring, springEasing } from '../lib/motion/spring.ts';
import { dropLine, dropPosition, moveIndex } from '../lib/reorder.ts';

/** What `cz:select` carries from a tree: every selected item, and the one with focus. */
export interface TreeSelectDetail {
  readonly items: readonly HTMLElement[];
  readonly item: HTMLElement;
}
/** What `cz:rename` carries; cancel it to keep the old name. */
export interface TreeRenameDetail {
  readonly item: HTMLElement;
  readonly from: string;
  readonly to: string;
}
/** What `cz:move` carries; cancel it to move the items yourself, or not at all. */
export interface TreeMoveDetail {
  readonly items: readonly HTMLElement[];
  readonly target: HTMLElement;
  readonly position: 'before' | 'after' | 'inside';
}

const ITEM = '[role="treeitem"]';
/** How long a pause in typing a name starts it again, in milliseconds. */
const PAUSE = 600;
const groupOf = (item: Element): HTMLElement | null => item.querySelector<HTMLElement>(':scope > [role="group"]');
const rowOf = (item: Element): HTMLElement | null => item.querySelector<HTMLElement>(':scope > .cz-tree-row');
const labelElement = (item: Element): HTMLElement | null =>
  item.querySelector<HTMLElement>(':scope > .cz-tree-row > .cz-tree-label');
const nameOf = (item: Element): string => (labelElement(item) ?? rowOf(item))?.textContent?.trim() ?? '';
const isFolder = (item: Element): boolean => item.hasAttribute('aria-expanded');
const isOpen = (item: Element): boolean => item.getAttribute('aria-expanded') === 'true';
const parentItem = (item: Element): HTMLElement | null => item.parentElement?.closest<HTMLElement>(ITEM) ?? null;

/**
 * A tree (`[role=tree]` of `[role=treeitem]` items, folders carrying `aria-expanded` and a `[role=group]` of
 * children). The WAI-ARIA tree keys: Up and Down, Right opens or steps in, Left closes or steps out, Home, End,
 * `*` opens every sibling, typing a name's first letters; Enter opens a leaf (`cz:open`) or toggles a folder.
 * Selection follows focus; Shift extends it and Cmd or Ctrl adds to it (with `aria-multiselectable`), and each
 * change fires `cz:select`. F2 renames in place (`cz:rename`), its field named from `data-label-rename`. Rows drag
 * onto, before or after others (`cz:move`, cancelable), and Alt with Up or Down moves the focused item among its
 * siblings, said aloud from `data-label-moved`; on a touch screen a finger rests on a row to take it, so a swipe
 * still scrolls. Clicking a folder's row toggles it, or only its chevron with `data-toggle="chevron"`. Items added
 * later, such as a folder's children loaded as it opens, are laid out as they arrive.
 * Buttons in a row's `.cz-tree-actions` (`.cz-tree-action` with `data-action`, such as hidden or locked) toggle
 * `aria-pressed`, mark the item with `data-<action>` and fire `cz:change` on it.
 */
export function tree(root: HTMLElement): Disposer {
  const multi = root.getAttribute('aria-multiselectable') === 'true';
  const controller = new AbortController();
  const { signal } = controller;
  // What wiring and layout set, put back when the tree is disposed.
  const t = track(signal);
  const plate = glide(root, { items: '.cz-tree-row' });
  let anchorItem: HTMLElement | null = null;
  // A drag in progress, its ghost still fading, or a rename open, ends here when the tree is disposed.
  const live = new Set<Disposer>();

  /** Every item a reader can see: not inside a closed folder. */
  const visible = (): HTMLElement[] =>
    [...root.querySelectorAll<HTMLElement>(ITEM)].filter(
      (item) => !item.parentElement?.closest('[role="group"][hidden]'),
    );
  const selected = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(`${ITEM}[aria-selected="true"]`)];

  /** Depths for indents, guides and levels; run again after items move or arrive. */
  const layout = (): void => {
    const walk = (list: Element, depth: number): void => {
      let index = 0;
      for (const item of list.querySelectorAll<HTMLElement>(`:scope > ${ITEM}`)) {
        t.style(item, '--cz-depth', String(depth));
        t.style(item, '--cz-index', String(index++));
        t.attr(item, 'aria-level', String(depth + 1));
        if (multi && !item.hasAttribute('aria-selected')) t.attr(item, 'aria-selected', 'false');
        // One Tab stop: an item that arrives later waits for the arrows.
        if (!item.hasAttribute('tabindex')) t.attr(item, 'tabindex', '-1');
        const group = groupOf(item);
        if (group) {
          t.style(group, '--cz-depth', String(depth));
          if (!isOpen(item) && !group.hidden) t.attr(group, 'hidden', '');
          walk(group, depth + 1);
        }
      }
    };
    walk(root, 0);
    // The tree stays one Tab stop when the item that held it leaves, or when every item arrives later.
    const stop = root.querySelector(`${ITEM}[tabindex="0"]`) ? null : (selected()[0] ?? visible()[0]);
    if (stop) t.attr(stop, 'tabindex', '0');
  };
  layout();
  // Items added or taken away later, such as children loaded as a folder opens, get their depths and levels too.
  const arrivals = new MutationObserver((records) => {
    const touched = records.some((record) =>
      [...record.addedNodes, ...record.removedNodes].some(
        (node) => node instanceof Element && (node.matches(`${ITEM}, [role="group"]`) || node.querySelector(ITEM)),
      ),
    );
    if (touched) layout();
  });
  arrivals.observe(root, { childList: true, subtree: true });

  const focusItem = (item: HTMLElement | undefined, { scroll = true } = {}): void => {
    if (!item) return;
    for (const other of root.querySelectorAll<HTMLElement>(ITEM)) other.tabIndex = other === item ? 0 : -1;
    item.focus({ preventScroll: !scroll });
    const row = item.querySelector(':scope > .cz-tree-row');
    if (scroll && row) reveal(row);
  };
  const initial = selected()[0] ?? visible()[0];
  for (const item of root.querySelectorAll<HTMLElement>(ITEM)) t.attr(item, 'tabindex', item === initial ? '0' : '-1');

  const selectionChanged = (item: HTMLElement): void => {
    const detail: TreeSelectDetail = { items: selected(), item };
    emit(item, 'cz:select', detail);
  };
  const choose = (item: HTMLElement, mode: 'only' | 'add' | 'range'): void => {
    if (mode === 'only' || !multi) {
      for (const other of selected()) if (other !== item) other.setAttribute('aria-selected', 'false');
      item.setAttribute('aria-selected', 'true');
      anchorItem = item;
    } else if (mode === 'add') {
      item.setAttribute('aria-selected', String(item.getAttribute('aria-selected') !== 'true'));
      anchorItem = item;
    } else {
      const list = visible();
      const b = list.indexOf(item);
      const from = anchorItem ? list.indexOf(anchorItem) : -1;
      // An anchor folded away or taken out since leaves the range to start from this item.
      if (from < 0) anchorItem = item;
      const a = from < 0 ? b : from;
      const [low, high] = a < b ? [a, b] : [b, a];
      list.forEach((other, i) => {
        other.setAttribute('aria-selected', String(i >= low && i <= high));
      });
    }
    selectionChanged(item);
  };

  const open = (item: HTMLElement, state = !isOpen(item)): void => {
    const group = groupOf(item);
    if (!group || isOpen(item) === state) return;
    item.setAttribute('aria-expanded', String(state));
    if (state) {
      group.hidden = false;
      if (!calm(root) && !byKeyboard()) {
        group.dataset.entering = '';
        const count = group.querySelectorAll(`:scope > ${ITEM}`).length;
        window.setTimeout(() => delete group.dataset.entering, 280 + Math.min(count, 12) * 16);
        void expand(group);
      }
    } else if (calm(root) || byKeyboard()) group.hidden = true;
    else {
      void collapse(group).then(() => {
        if (!isOpen(item)) {
          group.hidden = true;
          for (const animation of group.getAnimations()) animation.cancel();
          group.style.removeProperty('overflow');
        }
      });
    }
  };

  // Pointer: a click selects; on a folder it also toggles, or only on the chevron with data-toggle="chevron".
  let dragged = false;
  root.addEventListener(
    'click',
    (event) => {
      if (dragged) {
        dragged = false;
        return;
      }
      // A row's own actions (show, lock) toggle themselves and leave the selection alone.
      const action = closest(event.target, '.cz-tree-action');
      if (action && root.contains(action)) {
        const item = action.closest<HTMLElement>(ITEM);
        const on = action.getAttribute('aria-pressed') !== 'true';
        action.setAttribute('aria-pressed', String(on));
        if (item && action.dataset.action) item.toggleAttribute(`data-${action.dataset.action}`, on);
        if (item) emit(item, 'cz:change', { item, action: action.dataset.action ?? '', on });
        return;
      }
      const row = closest(event.target, '.cz-tree-row');
      const item = row?.parentElement;
      if (!row || !item?.matches(ITEM) || closest(event.target, '.cz-tree-rename')) return;
      const meta = event.metaKey || event.ctrlKey;
      choose(item, event.shiftKey ? 'range' : meta ? 'add' : 'only');
      focusItem(item, { scroll: false });
      if (!isFolder(item) || event.shiftKey || meta) return;
      const box = row.getBoundingClientRect();
      const indent = Number.parseFloat(getComputedStyle(row).paddingInlineStart);
      const chevron = rtl(root) ? box.right - event.clientX < indent + 16 : event.clientX - box.left < indent + 16;
      if (root.dataset.toggle !== 'chevron' || chevron) open(item);
    },
    { signal },
  );
  root.addEventListener(
    'dblclick',
    (event) => {
      const item = closest(event.target, '.cz-tree-row')?.parentElement;
      if (item?.matches(ITEM) && !isFolder(item)) emit(item, 'cz:open', { item });
    },
    { signal },
  );
  // Focus moves the plate too; keys land it at once. A tap focuses its row as well, and leaves no plate behind.
  root.addEventListener(
    'focusin',
    (event) => {
      const item = closest(event.target, ITEM);
      if (item && item === event.target && !byTouch()) plate.moveTo(rowOf(item), { instant: byKeyboard() });
    },
    { signal },
  );

  let typed = '';
  let typedAt = 0;
  root.addEventListener(
    'keydown',
    (event) => {
      const item = event.target instanceof HTMLElement && event.target.matches(ITEM) ? event.target : null;
      if (!item || composing(event)) return;
      if (event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        event.preventDefault();
        if (!root.hasAttribute('data-no-drag')) moveAmongSiblings(item, event);
        return;
      }
      const list = visible();
      const index = list.indexOf(item);
      const forward = rtl(root) ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl(root) ? 'ArrowRight' : 'ArrowLeft';
      const meta = event.metaKey || event.ctrlKey;
      let next: HTMLElement | undefined;
      let extend = event.shiftKey && multi;
      // Typing goes to the next item whose name starts with the letters; a pause starts the word again. Shift held for
      // a capital extends nothing.
      const spelling = typed !== '' && event.timeStamp - typedAt <= PAUSE;
      const spell = (): HTMLElement | undefined => {
        extend = false;
        typed = spelling ? typed + event.key : event.key;
        typedAt = event.timeStamp;
        const word = typed.toLowerCase();
        const from = typed.length === 1 ? index + 1 : index;
        return [...list.slice(from), ...list.slice(0, from)].find((other) =>
          nameOf(other).toLowerCase().startsWith(word),
        );
      };
      switch (event.key) {
        case 'ArrowDown':
          next = list[index + 1];
          break;
        case 'ArrowUp':
          next = list[index - 1];
          break;
        case 'Home':
          next = list[0];
          break;
        case 'End':
          next = list.at(-1);
          break;
        case forward:
          if (isFolder(item) && !isOpen(item)) open(item, true);
          else if (isOpen(item)) next = groupOf(item)?.querySelector<HTMLElement>(`:scope > ${ITEM}`) ?? undefined;
          event.preventDefault();
          break;
        case back:
          if (isOpen(item)) open(item, false);
          else next = parentItem(item) ?? undefined;
          event.preventDefault();
          break;
        case 'Enter':
          event.preventDefault();
          if (isFolder(item)) open(item);
          else emit(item, 'cz:open', { item });
          return;
        case ' ':
          event.preventDefault();
          // Inside a word being typed, a space is part of the name.
          if (spelling && typesText(event)) {
            next = spell();
            break;
          }
          choose(item, multi && meta ? 'add' : 'only');
          return;
        case 'F2':
          event.preventDefault();
          rename(item);
          return;
        case '*':
          for (const sibling of item.parentElement?.querySelectorAll<HTMLElement>(`:scope > ${ITEM}`) ?? []) {
            if (isFolder(sibling)) open(sibling, true);
          }
          event.preventDefault();
          return;
        default:
          if (meta && event.key.toLowerCase() === 'a' && multi) {
            event.preventDefault();
            for (const other of list) other.setAttribute('aria-selected', 'true');
            selectionChanged(item);
            return;
          }
          if (typesText(event)) next = spell();
      }
      if (!next) return;
      event.preventDefault();
      focusItem(next);
      if (extend) choose(next, 'range');
      else if (!meta) choose(next, 'only');
    },
    { signal },
  );

  /** Renames an item in place: a field over its label, Enter keeps it, Escape leaves it as it was. */
  const rename = (item: HTMLElement): void => {
    const text = labelElement(item);
    if (!text || item.querySelector('.cz-tree-rename')) return;
    const from = text.textContent?.trim() ?? '';
    // The field and the hidden label, put back as the rename ends or when the tree is disposed mid-rename.
    const field = track();
    const input = field.made(document.createElement('input'));
    input.className = 'cz-tree-rename';
    input.value = from;
    const words = label(root, 'rename', { name: from });
    input.setAttribute('aria-label', words);
    field.attr(text, 'hidden', '');
    text.after(input);
    input.focus();
    const dot = from.lastIndexOf('.');
    input.setSelectionRange(0, isFolder(item) || dot <= 0 ? from.length : dot);
    let done = false;
    const close = (): void => {
      done = true;
      live.delete(close);
      field();
    };
    // Focus goes back to the item, unless the rename ended because focus went somewhere else: a click into another
    // field or a Tab keeps it there.
    const finish = (keep: boolean, refocus: boolean): void => {
      if (done) return;
      const to = input.value.trim();
      close();
      if (keep && to && to !== from) {
        const detail: TreeRenameDetail = { item, from, to };
        const accepted = item.dispatchEvent(new CustomEvent('cz:rename', { bubbles: true, cancelable: true, detail }));
        if (accepted) text.textContent = to;
      }
      if (refocus) focusItem(item, { scroll: false });
    };
    live.add(close);
    // Enter and Escape belong to the field: refused as well as stopped, so a dialog or popover around the tree does not
    // close on them and a form around it is not sent.
    input.addEventListener(
      'keydown',
      (event) => {
        event.stopPropagation();
        if (composing(event)) return;
        if (event.key !== 'Enter' && event.key !== 'Escape') return;
        event.preventDefault();
        finish(event.key === 'Enter', true);
      },
      { signal },
    );
    input.addEventListener('blur', (event) => finish(true, event.relatedTarget === null), { signal });
    input.addEventListener('click', (event) => event.stopPropagation(), { signal });
  };
  root.addEventListener(
    'cz:rename-request',
    (event) => {
      const item = closest(event.target, ITEM);
      if (item) rename(item);
    },
    { signal },
  );

  // Drag to move: a mouse or a pen once it moves, a finger once it has rested on the row, so a swipe still scrolls.
  const hold = dragHold(root);
  root.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || root.hasAttribute('data-no-drag')) return;
      const row = closest(event.target, '.cz-tree-row');
      const item = row?.parentElement;
      if (!row || !item?.matches(ITEM) || closest(event.target, '.cz-tree-rename, .cz-tree-action')) return;
      const start = { x: event.clientX, y: event.clientY };
      let ready = false;
      const release = hold.press(event, () => {
        ready = true;
        if (event.pointerType !== 'touch') return;
        stopPending();
        drag(item, event, release);
      });
      const pending = (moved: PointerEvent): void => {
        if (moved.pointerId !== event.pointerId) return;
        if (!ready || Math.hypot(moved.clientX - start.x, moved.clientY - start.y) < 5) return;
        stopPending();
        drag(item, moved, release);
      };
      const stopPending = (): void => {
        window.removeEventListener('pointermove', pending);
        window.removeEventListener('pointerup', ended);
        window.removeEventListener('pointercancel', ended);
      };
      const ended = (done: PointerEvent): void => {
        if (done.pointerId !== event.pointerId) return;
        stopPending();
        release();
      };
      window.addEventListener('pointermove', pending, { signal });
      window.addEventListener('pointerup', ended, { signal });
      window.addEventListener('pointercancel', ended, { signal });
    },
    { signal },
  );

  const drag = (item: HTMLElement, from: PointerEvent, release: () => void): void => {
    const moving = item.getAttribute('aria-selected') === 'true' ? selected() : [item];
    // A folder carries its children with it, so only the topmost of the moving items count.
    const items = moving.filter((one) => !moving.some((other) => other !== one && other.contains(one)));
    // What the drag sets and makes, put back as the ghost fades, or at once when the tree is disposed mid-drag.
    const gesture = track();
    dragged = true;
    gesture.attr(root, 'data-dragging', '');
    for (const one of items) gesture.attr(one, 'data-dragged', '');

    const ghost = gesture.made(document.createElement('div'));
    ghost.className = 'cz-tree-ghost';
    const icon = rowOf(item)?.querySelector(':scope > svg')?.cloneNode(true);
    if (icon) ghost.append(icon);
    ghost.append(nameOf(item));
    if (items.length > 1) {
      const count = document.createElement('span');
      count.className = 'cz-badge';
      count.textContent = String(items.length);
      ghost.append(count);
    }
    // A manual popover, shown while the drag lasts: in the top layer no dialog or sheet covers it, and its place is
    // the window's.
    ghost.setAttribute('popover', 'manual');
    document.body.append(ghost);
    ghost.showPopover();
    const line = gesture.made(document.createElement('div'));
    line.className = 'cz-tree-drop';
    root.append(line);

    // The ghost trails the pointer on a spring and leans with its speed.
    let px = from.clientX;
    let py = from.clientY;
    let lastX = px;
    let lean = 0;
    const paint = (): void => {
      ghost.style.translate = `${gx.value + 14}px ${gy.value - 10}px`;
      ghost.style.rotate = `${tilt.value}deg`;
    };
    const gx = new Spring(px, { config: SPRING.smooth, onUpdate: paint });
    const gy = new Spring(py, { config: SPRING.smooth, onUpdate: paint });
    const tilt = new Spring(0, { config: SPRING.lively, precision: 0.05, onUpdate: paint });
    paint();
    if (!calm(root)) {
      const { duration, easing } = springEasing(SPRING.pop);
      ghost.animate(
        [
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1 },
        ],
        { duration, easing },
      );
    }
    // The line starts past the target's indent on the reading side, so it mirrors on a right-to-left page.
    const indent = Number.parseFloat(getComputedStyle(root).getPropertyValue('--cz-tree-indent')) || 12;
    const mirrored = rtl(root);
    const lineTop = new Spring(0, { config: SPRING.snappy, onUpdate: (v) => (line.style.top = `${v}px`) });
    const lineDepth = new Spring(0, {
      config: SPRING.snappy,
      onUpdate: (v) => {
        const { left, width } = dropLine(v, indent, root.clientWidth, mirrored);
        line.style.left = `${left}px`;
        line.style.width = `${width}px`;
      },
    });

    let target: HTMLElement | null = null;
    let position: TreeMoveDetail['position'] = 'before';
    let hover = 0;
    let hoverItem: HTMLElement | null = null;
    let settleTilt = 0;
    let fade: Animation | null = null;
    const clearInto = (): void => {
      for (const into of root.querySelectorAll<HTMLElement>('[data-drop-into]'))
        gesture.attr(into, 'data-drop-into', null);
    };
    const aim = (x: number, y: number): void => {
      const under = document.elementFromPoint(x, y);
      const row = under?.closest<HTMLElement>('.cz-tree-row');
      const over = row?.parentElement?.matches(ITEM) && root.contains(row) ? row.parentElement : null;
      clearInto();
      if (!over || !row || items.some((one) => one === over || one.contains(over))) {
        target = null;
        delete line.dataset.shown;
        return;
      }
      const box = row.getBoundingClientRect();
      position = dropPosition((y - box.top) / box.height, { folder: isFolder(over), open: isOpen(over) });
      target = over;
      if (hoverItem !== over) {
        window.clearTimeout(hover);
        hoverItem = over;
        if (isFolder(over) && !isOpen(over)) hover = window.setTimeout(() => open(over, true), 650);
      }
      if (position === 'inside') {
        gesture.attr(over, 'data-drop-into', '');
        delete line.dataset.shown;
        return;
      }
      const host = root.getBoundingClientRect();
      const top = (position === 'before' ? box.top : box.bottom) - host.top + root.scrollTop - 1;
      const depth = Number(over.style.getPropertyValue('--cz-depth')) || 0;
      if (!line.dataset.shown) {
        lineTop.jump(top);
        lineDepth.jump(depth);
      } else {
        lineTop.to(top);
        lineDepth.to(depth);
      }
      line.dataset.shown = '';
    };
    const move = (event: PointerEvent): void => {
      if (event.pointerId !== from.pointerId) return;
      px = event.clientX;
      py = event.clientY;
      lean = Math.max(-8, Math.min(8, (px - lastX) * 0.6));
      lastX = px;
      gx.to(px);
      gy.to(py);
      tilt.to(lean);
      window.clearTimeout(settleTilt);
      settleTilt = window.setTimeout(() => tilt.to(0), 80);
      aim(px, py);
    };
    const unlisten = (): void => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      window.removeEventListener('keydown', key, true);
      release();
      window.clearTimeout(hover);
      window.clearTimeout(settleTilt);
    };
    /** Ends the drag where it is: nothing moves, the ghost and the line go, and every mark comes off. */
    const stop = (): void => {
      unlisten();
      fade?.cancel();
      for (const spring of [gx, gy, tilt, lineTop, lineDepth]) spring.stop();
      gesture();
      live.delete(stop);
    };
    const end = (drop: boolean): void => {
      unlisten();
      // A finger lifted after a drag may still send a click, later than the flag below lasts.
      if (from.pointerType === 'touch') swallowClick();
      clearInto();
      gesture.attr(root, 'data-dragging', null);
      for (const one of items) gesture.attr(one, 'data-dragged', null);
      line.remove();
      for (const spring of [lineTop, lineDepth]) spring.stop();
      const landed = drop && target !== null;
      if (landed && target) place(items, target, position);
      // The ghost flies home to the first row if nothing moved, and fades where it is if something did.
      const home = rowOf(items[0] as HTMLElement)?.getBoundingClientRect();
      if (!landed && home && !calm(root)) {
        gx.to(home.left - 14 + 8);
        gy.to(home.top + 10 + home.height / 2 - 10);
      }
      tilt.to(0);
      fade = ghost.animate([{ opacity: 1 }, { opacity: 0, scale: landed ? 0.8 : 1 }], {
        duration: landed ? 160 : 260,
        delay: landed ? 0 : 120,
        easing: 'ease-in',
        fill: 'forwards',
      });
      fade.finished.then(stop, stop);
      // The click that ends a drag must not also select.
      window.setTimeout(() => (dragged = false), 0);
    };
    const up = (event: PointerEvent): void => {
      if (event.pointerId === from.pointerId) end(true);
    };
    // The page taking the pointer back, a scroll or the system, drops nothing.
    const cancel = (event: PointerEvent): void => {
      if (event.pointerId === from.pointerId) end(false);
    };
    const key = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      end(false);
    };
    live.add(stop);
    window.addEventListener('pointermove', move, { signal });
    window.addEventListener('pointerup', up, { signal });
    window.addEventListener('pointercancel', cancel, { signal });
    window.addEventListener('keydown', key, { capture: true, signal });
    aim(px, py);
  };

  /**
   * Moves items before, after or into a target, every row sliding from where it was, or landing at once (`instant`,
   * for the keys). Returns whether they moved: a page may cancel `cz:move`.
   */
  const place = (
    items: HTMLElement[],
    target: HTMLElement,
    position: TreeMoveDetail['position'],
    instant = false,
  ): boolean => {
    const detail: TreeMoveDetail = { items, target, position };
    const accepted = target.dispatchEvent(new CustomEvent('cz:move', { bubbles: true, cancelable: true, detail }));
    const group = position === 'inside' ? groupOf(target) : null;
    if (!accepted || (position === 'inside' && !group)) return false;
    const rows = visible()
      .map((one) => rowOf(one))
      .filter((row): row is HTMLElement => row !== null);
    const before = new Map(rows.map((row) => [row, row.getBoundingClientRect().top]));
    if (group) {
      group.append(...items);
      open(target, true);
    } else if (position === 'before') target.before(...items);
    else target.after(...items);
    layout();
    // Moving an item in the page takes its focus away, so it comes back to the first one moved.
    focusItem(items[0], { scroll: instant });
    if (instant || calm(root)) return true;
    const spring = springEasing(SPRING.smooth);
    for (const row of rows) {
      const dy = (before.get(row) ?? 0) - row.getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5) row.animate([{ translate: `0 ${dy}px` }, { translate: '0 0' }], spring);
    }
    return true;
  };

  /** Alt with Up or Down: the item moves before the sibling above it or after the one below, and says where it went. */
  const moveAmongSiblings = (item: HTMLElement, event: KeyboardEvent): void => {
    const siblings = (): HTMLElement[] => [
      ...(item.parentElement?.querySelectorAll<HTMLElement>(`:scope > ${ITEM}`) ?? []),
    ];
    const list = siblings();
    const from = list.indexOf(item);
    const to = moveIndex(event, from, list.length, { orientation: 'vertical' }) ?? from;
    const target = list[to];
    if (!target || to === from || !place([item], target, to < from ? 'before' : 'after', true)) return;
    const now = siblings();
    const words = label(root, 'moved', { name: nameOf(item), position: now.indexOf(item) + 1, total: now.length });
    announce(words);
  };

  return () => {
    arrivals.disconnect();
    for (const stop of [...live]) stop();
    controller.abort();
    hold.destroy();
    plate.destroy();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-tree', attach: tree };
