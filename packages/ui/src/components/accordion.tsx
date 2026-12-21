'use client';

import {
  type ComponentProps,
  createContext,
  type MouseEvent,
  type ReactNode,
  type ToggleEvent,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cancelAnimations } from '../lib/motion/animate.ts';
import { glide } from '../lib/motion/glide.ts';
import { collapse, expand } from '../lib/motion/layout.ts';
import { cx, ownEvent, useControllable, useLatest, useMergedRef } from '../lib/react.ts';

/** What an item shows its accordion: whether it is open, and how to close it when another one opens. */
interface ItemHandle {
  readonly current: { readonly open: boolean; readonly close: () => void };
}

interface AccordionState {
  readonly exclusive: boolean;
  readonly items: Set<ItemHandle>;
}

const AccordionContext = createContext<AccordionState | null>(null);

function useAccordion(part: string): AccordionState {
  const state = use(AccordionContext);
  if (!state) throw new Error(`<${part}> goes inside <Accordion>.`);
  return state;
}

export interface AccordionProps extends ComponentProps<'div'> {
  /** One item open at a time: opening one closes the open one at the same time. Default: false. */
  readonly exclusive?: boolean;
}

/**
 * Shows and hides text. One wash glides over the headers; an item opens on a spring and closes quicker, and its
 * chevron turns with it.
 */
export function Accordion({ exclusive = false, className, ref, children, ...props }: AccordionProps) {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const [items] = useState(() => new Set<ItemHandle>());
  const state = useMemo<AccordionState>(() => ({ exclusive, items }), [exclusive, items]);

  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const plate = glide(root, { items: 'summary', className: 'cz-glide-over' });
    return () => plate.destroy();
  }, []);

  return (
    <AccordionContext value={state}>
      <div
        {...props}
        ref={merged}
        className={cx('cz-accordion', className)}
        data-exclusive={exclusive ? '' : undefined}
      >
        {children}
      </div>
    </AccordionContext>
  );
}

export interface AccordionItemProps extends Omit<ComponentProps<'details'>, 'open'> {
  /** The header, always in view; pressing it opens or closes the item. */
  readonly summary: ReactNode;
  /** Whether the item is open, when the parent keeps it. */
  readonly open?: boolean;
  /** Whether the item starts open, when it keeps its own state. Default: false. */
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

/**
 * One item: a native details element whose panel opens on a spring and closes quicker. A press during either takes
 * it back from where it got to.
 */
export function AccordionItem({
  summary,
  open,
  defaultOpen = false,
  onOpenChange,
  onToggle,
  children,
  ...props
}: AccordionItemProps) {
  const accordion = useAccordion('AccordionItem');
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const panel = useRef<HTMLDivElement>(null);

  // Every change starts a motion: an opening, or a closing during which the element stays open.
  const [seen, setSeen] = useState(shown);
  const [moving, setMoving] = useState<'opening' | 'closing' | null>(null);
  if (seen !== shown) {
    setSeen(shown);
    setMoving(shown ? 'opening' : 'closing');
  }

  const self = useLatest({ open: shown, close: () => setShown(false) });
  useEffect(() => {
    accordion.items.add(self);
    return () => {
      accordion.items.delete(self);
    };
  }, [accordion, self]);

  // Before paint, so an opening never shows its full height first.
  useLayoutEffect(() => {
    const element = panel.current;
    if (!element || moving === null) return;
    let current = true;
    void (moving === 'opening' ? expand(element) : collapse(element)).then(() => {
      if (current) setMoving(null);
    });
    return () => {
      current = false;
    };
  }, [moving]);
  // Once the element is closed, the closing lets go of its last frame, so the next opening starts clean.
  useLayoutEffect(() => {
    const element = panel.current;
    if (!element || moving !== null || shown) return;
    cancelAnimations(element);
    element.style.removeProperty('overflow');
  }, [moving, shown]);

  const change = (next: boolean): void => {
    if (next && accordion.exclusive) {
      // Every other open item closes, one still opening included, so only one is ever left open.
      for (const item of accordion.items) if (item !== self && item.current.open) item.current.close();
    }
    setShown(next);
  };
  const press = (event: MouseEvent<HTMLElement>): void => {
    // The item moves on its own springs, so the element is not left to toggle itself. A press during a motion takes
    // it back from where it got to.
    event.preventDefault();
    change(!shown);
  };
  // The browser opens an item by itself to show what it found in it, as find in page does: the state follows, at once.
  const toggled = (event: ToggleEvent<HTMLDetailsElement>): void => {
    onToggle?.(event);
    if (moving !== null || shown || !event.currentTarget.open) return;
    setSeen(true);
    change(true);
  };

  return (
    <details
      {...props}
      // React hands this item the toggles of an item or a details element inside it too; those are never its own.
      onToggle={ownEvent(toggled)}
      open={shown || moving === 'closing'}
      data-opening={moving === 'opening' ? '' : undefined}
      data-closing={moving === 'closing' ? '' : undefined}
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: a summary is its details element's own button. */}
      <summary onClick={press}>{summary}</summary>
      <div ref={panel} className="cz-accordion-panel">
        <div className="cz-accordion-body">{children}</div>
      </div>
    </details>
  );
}
