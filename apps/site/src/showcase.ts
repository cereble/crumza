import { wireDesign } from './apps/design';
import { wireDocs } from './apps/docs';
import { wireEditor } from './apps/editor';
import { wireSheets } from './apps/sheets';
import { wireSlides } from './apps/slides';
import { byKeyboard, trackInput } from './crumza/lib/motion';
import { showcase } from './motion/showcase';
import { workspaceMotion } from './motion/workspace';

// This bundle keeps its own copy of the input tracker, so start it first: the first key press then lands at once.
trackInput();

// The five apps are on the page together, each live in its own window.
const apps: readonly (readonly [string, (root: HTMLElement) => void])[] = [
  ['s-editor', (root) => wireEditor(root)],
  ['s-design', wireDesign],
  ['s-docs', wireDocs],
  ['s-sheets', wireSheets],
  ['s-slides', (root) => wireSlides(root, { instant: byKeyboard })],
];
for (const [id, wire] of apps) {
  const root = document.getElementById(id);
  if (root) {
    workspaceMotion(root);
    wire(root);
  }
}
showcase();
