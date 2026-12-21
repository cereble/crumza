import { opened } from '../overlays.ts';
import { animate, cancelAnimations, EASE_IN, EASE_OUT } from './animate.ts';
import { calm } from './env.ts';
import { SPRING, springEasing } from './spring.ts';

// How small a dialog with nothing to grow out of starts, about its own centre.
const CENTRE_SCALE = 0.9;

/** The trigger, while it is on the page with a box to grow out of or shrink back into. */
const boxed = (trigger: Element | null | undefined): Element | null =>
  trigger?.isConnected && trigger.getClientRects().length > 0 ? trigger : null;

/**
 * The transform that puts `dialog` over `trigger`, shrunk to the trigger's width. Without a trigger that has a box
 * (none given, hidden, or gone from the page, as a menu row is once its menu closes) it stays on its own centre.
 */
function towards(dialog: Element, trigger: Element | null): string {
  if (!trigger) return `scale(${CENTRE_SCALE})`;
  const end = dialog.getBoundingClientRect();
  const start = trigger.getBoundingClientRect();
  const scale = Math.max(0.25, Math.min(1, start.width / end.width));
  const dx = start.left + start.width / 2 - (end.left + end.width / 2);
  const dy = start.top + start.height / 2 - (end.top + end.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${scale})`;
}

/** Where a dialog and its backdrop are painted on this frame, so motion that takes over starts there. */
function frame(dialog: HTMLDialogElement): { transform: string; filter: string; opacity: string; dim: string } {
  const style = getComputedStyle(dialog);
  const dim = getComputedStyle(dialog, '::backdrop').opacity || '1';
  return { transform: style.transform, filter: style.filter, opacity: style.opacity, dim };
}

/**
 * Fades the dialog's backdrop. Firefox 128 cannot animate ::backdrop from script and throws, which would stop the
 * dialog opening or closing with it; there the backdrop comes and goes with the dialog instead.
 */
function fadeBackdrop(
  dialog: HTMLDialogElement,
  opacity: string[] | number[],
  options: KeyframeAnimationOptions,
): void {
  try {
    dialog.animate({ opacity }, { ...options, pseudoElement: '::backdrop' });
  } catch {
    // Nothing to do: the backdrop simply does not fade.
  }
}

/** Cancels the dialog's own motion and its backdrop's; children still settling in carry on. */
function cancelOwn(dialog: HTMLDialogElement): void {
  for (const animation of dialog.getAnimations({ subtree: true })) {
    if (animation.effect instanceof KeyframeEffect && animation.effect.target === dialog) animation.cancel();
  }
}

interface Closing {
  readonly done: Promise<void>;
  cancelled: boolean;
}

const closing = new WeakMap<HTMLDialogElement, Closing>();

/**
 * Opens a modal dialog that grows out of `trigger` over a dimming page, or from its own centre when the trigger has
 * no box, and reports it to the overlay stack (`opened()`), for engines that send no toggle event for dialogs.
 * Children marked `data-stagger` settle in one after another. Opening a dialog that is closing takes the close back:
 * it grows again from where it had got to; one the browser closed meanwhile (Escape, `close()`, a form) opens
 * afresh. Resolves when the dialog has landed; at once for a dialog already open.
 */
export async function openFrom(dialog: HTMLDialogElement, trigger?: Element | null): Promise<void> {
  const close = closing.get(dialog);
  if (close) {
    close.cancelled = true;
    closing.delete(dialog);
    const from = frame(dialog);
    cancelOwn(dialog);
    // Closed by the browser meanwhile, it opens afresh below; the close's held frames, the backdrop's too, are gone.
    if (dialog.open) {
      if (calm(dialog)) return;
      dialog.animate({ opacity: [from.opacity, '1'] }, { duration: 180, easing: EASE_OUT });
      fadeBackdrop(dialog, [from.dim, '1'], { duration: 260, easing: EASE_OUT });
      await animate(
        dialog,
        { transform: [from.transform, 'none'], filter: [from.filter, 'blur(0)'] },
        springEasing(SPRING.smooth),
      );
      return;
    }
  }
  if (dialog.open) return;
  cancelAnimations(dialog);
  dialog.showModal();
  opened(dialog);
  if (calm(dialog)) return;
  const growing = animate(
    dialog,
    [
      { transform: towards(dialog, boxed(trigger)), filter: 'blur(3px)' },
      { transform: 'none', filter: 'blur(0)' },
    ],
    springEasing(SPRING.smooth),
  );
  dialog.animate({ opacity: [0, 1] }, { duration: 180, easing: EASE_OUT });
  fadeBackdrop(dialog, [0, 1], { duration: 260, easing: EASE_OUT });
  dialog.querySelectorAll('[data-stagger]').forEach((child, i) => {
    child.animate(
      { opacity: [0, 1], translate: ['0 6px', '0 0'] },
      { duration: 320, delay: 55 + Math.min(i, 5) * 32, easing: EASE_OUT, fill: 'backwards' },
    );
  });
  await growing;
}

/**
 * Shrinks a dialog back into `trigger`, or toward its own centre when the trigger has no box, then closes it with
 * `returnValue`. A second call waits for the first. An `openFrom` during the close takes it back: the dialog stays
 * open (or opens again, when the browser closed it meanwhile) and the promise still resolves.
 */
export function closeTo(dialog: HTMLDialogElement, trigger?: Element | null, returnValue?: string): Promise<void> {
  const pending = closing.get(dialog);
  if (pending) return pending.done;
  if (!dialog.open) return Promise.resolve();
  if (calm(dialog)) {
    dialog.close(returnValue);
    return Promise.resolve();
  }
  // The trigger is measured at rest. A quick dismissal starts at the current painted frame, the dialog's and its
  // backdrop's, so neither jumps back to full before it goes.
  const from = frame(dialog);
  cancelOwn(dialog);
  const transform = towards(dialog, boxed(trigger));
  dialog.animate({ opacity: [from.opacity, from.opacity, '0'] }, { duration: 170, easing: EASE_IN, fill: 'forwards' });
  fadeBackdrop(dialog, [from.dim, '0'], { duration: 200, easing: EASE_IN, fill: 'forwards' });
  const state: Closing = {
    cancelled: false,
    done: animate(
      dialog,
      { transform: [from.transform, transform], filter: [from.filter, 'blur(3px)'] },
      { duration: 180, easing: EASE_IN, fill: 'forwards' },
    ).then(() => {
      if (state.cancelled) return;
      closing.delete(dialog);
      dialog.close(returnValue);
      // Its own motion and its children's ends here. What it holds in the top layer, such as a toast list moved in
      // from the page, is drawn apart from it and goes on moving.
      for (const animation of dialog.getAnimations({ subtree: true })) {
        const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null;
        const layer = target?.closest(':popover-open');
        if (layer && layer !== dialog && dialog.contains(layer)) continue;
        animation.cancel();
      }
    }),
  };
  closing.set(dialog, state);
  return state.done;
}
