import { wireDashboard } from './apps/dashboard';
import { wireDesign } from './apps/design';
import { wireDocs } from './apps/docs';
import { wireEditor } from './apps/editor';
import { wireSheets } from './apps/sheets';
import { wireSlides } from './apps/slides';
import { enhance } from './crumza/enhance';
import { docs, docsBefore } from './docs/client';
import { arrive } from './motion/arrive';
import { look } from './motion/look';
import { reel } from './motion/reel';
import { tour } from './motion/tour';

docsBefore();
// The bar's looks show the saved choice before the toolbar places its plates.
look();
enhance();
// The board's windows play as their apps do; they cannot be focused or clicked, only watched.
const window_ = (id: string): HTMLElement | null => document.getElementById(id);
const apps: readonly (readonly [string, (root: HTMLElement) => void])[] = [
  ['b-editor', (root) => wireEditor(root)],
  ['b-design', wireDesign],
  ['b-docs', wireDocs],
  ['b-sheets', wireSheets],
  ['b-slides', (root) => wireSlides(root, { morph: false })],
  ['b-harbor', wireDashboard],
];
for (const [id, wire] of apps) {
  const root = window_(id);
  if (root) wire(root);
}
tour();
reel();
arrive();
docs();
