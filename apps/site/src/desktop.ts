import { wireDesign } from './apps/design';
import { wireDocs } from './apps/docs';
import { wireEditor } from './apps/editor';
import { wireSheets } from './apps/sheets';
import { wireSlides } from './apps/slides';
import { enhance } from './crumza/enhance';
import { byKeyboard, reveal } from './crumza/lib/motion';
import { workspaceMotion } from './motion/workspace';

/**
 * The demo's View menu changes this window's colours alone. Nothing is saved, so the visitor's own choice still opens
 * every other page of the site; with no mode set, the window follows the system.
 */
const showMode = (mode?: 'light' | 'dark'): void => {
  void reveal(() => {
    const root = document.documentElement;
    if (mode) root.dataset.mode = mode;
    else delete root.dataset.mode;
  });
};

enhance();
const demo = document.querySelector<HTMLElement>('.win-app > .app');
if (demo) {
  workspaceMotion(demo);
  switch (demo.id) {
    case 'editor':
      wireEditor(demo, { setMode: showMode, followSystem: () => showMode() });
      break;
    case 'design':
      wireDesign(demo);
      break;
    case 'docs':
      wireDocs(demo);
      break;
    case 'sheets':
      wireSheets(demo);
      break;
    case 'slides':
      wireSlides(demo, { instant: byKeyboard });
      break;
  }
}
