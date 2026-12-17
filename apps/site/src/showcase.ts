import { wireDesign } from './apps/design';
import { wireDocs } from './apps/docs';
import { wireEditor } from './apps/editor';
import { wireSheets } from './apps/sheets';
import { wireSlides } from './apps/slides';
import { byKeyboard, trackInput } from './crumza/lib/motion';
import { forma } from './motion/forma';
import { reel } from './motion/reel';
import { tour } from './motion/tour';
import { workspaceMotion } from './motion/workspace';

// This bundle keeps its own copy of the input tracker, so start it first: the first key press then lands at once.
trackInput();

// The picker changes which workspace receives input. Keep edits when switching away and back.
const window_ = (id: string): HTMLElement | null => document.getElementById(id);
const apps: readonly (readonly [string, (root: HTMLElement) => void])[] = [
  ['b-editor', (root) => wireEditor(root)],
  ['b-design', wireDesign],
  ['b-docs', wireDocs],
  ['b-sheets', wireSheets],
  ['b-slides', (root) => wireSlides(root, { instant: byKeyboard })],
];
for (const [id, wire] of apps) {
  const root = window_(id);
  if (root) {
    workspaceMotion(root);
    wire(root);
  }
}
const collection = document.querySelector<HTMLElement>('.ws-gallery');
if (collection) forma(collection);
tour();
reel();
