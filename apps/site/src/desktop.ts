import { wireDesign } from './apps/design';
import { wireDocs } from './apps/docs';
import { wireEditor } from './apps/editor';
import { wireSheets } from './apps/sheets';
import { wireSlides } from './apps/slides';
import { enhance } from './crumza/enhance';
import { byKeyboard } from './crumza/lib/motion';
import { setMode } from './crumza/lib/theme';
import { workspaceMotion } from './motion/workspace';

enhance();
const demo = document.querySelector<HTMLElement>('.win-app > .app');
if (demo) {
  workspaceMotion(demo);
  switch (demo.id) {
    case 'editor':
      wireEditor(demo, { setMode: (mode) => void setMode(mode) });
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
