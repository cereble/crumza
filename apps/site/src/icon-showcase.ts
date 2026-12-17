import { trackInput } from './crumza/lib/motion';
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

  // The page paints its icons at rest first. Their motion, 240 KB of CSS, arrives after that first frame, so it never
  // holds up the page; what the stage shows of an icon comes when someone shows interest in it.
  requestAnimationFrame(() =>
    window.setTimeout(() => {
      const motion = document.createElement('link');
      motion.rel = 'stylesheet';
      motion.href = '/icons.css';
      document.head.append(motion);
    }),
  );
}
