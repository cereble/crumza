import { play, stop } from './crumza/icons/icon';
import { animate, calm, SPRING, springEasing, trackInput } from './crumza/lib/motion';
import { loadIconMotion } from './icon-motion';
import { iconField } from './motion/icon-field';
import { iconStage } from './motion/icon-stage';

// The icon showcase's own code, at /icons/ alone, after site.js has wired the kit. This bundle keeps its own copy of the
// input tracker, so start it first: the first key press then lands at once here too.
trackInput();

const root = document.querySelector<HTMLElement>('[data-icon-showcase]');
const dialog = document.querySelector<HTMLDialogElement>('[data-icon-stage]');
if (root && dialog) {
  const stage = iconStage(dialog);
  const field = iconField(root, { open: stage.open, interest: stage.prepare });
  if (field) stage.attach(field);

  loadIconMotion(root);
  if (new URL(location.href).searchParams.get('style') === 'solid') {
    const solid = root.querySelector<HTMLInputElement>('[data-icon-style][value="fill"]');
    if (solid) {
      solid.checked = true;
      solid.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  // Unfold once from the centre. Each print plays its own gesture as it lands.
  if (!calm()) {
    const prints = [...root.querySelectorAll<HTMLElement>('[data-feature]')];
    const width = prints[0]?.offsetWidth ?? 0;
    prints.forEach((print, i) => {
      const offset = i - (prints.length - 1) / 2;
      const delay = Math.abs(offset) * 62;
      const travel = offset * width * (getComputedStyle(root).direction === 'rtl' ? 0.76 : -0.76);
      void animate(
        print,
        { transform: [`translateX(${travel}px) rotate(${-offset * 10}deg) scale(.74)`, 'none'] },
        { ...springEasing(SPRING.lively), delay, fill: 'backwards' },
      );
      window.setTimeout(
        () => {
          const drawing = print.querySelector('svg');
          if (!drawing || calm() || dialog.open) return;
          play(drawing);
          const tracks = drawing.getAnimations({ subtree: true });
          void Promise.allSettled(tracks.map((track) => track.finished)).then(() => stop(drawing));
        },
        300 + 95 * i,
      );
    });
  }
}
