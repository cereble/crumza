import { wireSlides } from '../../site/src/apps/slides.ts';
import { enhance } from './crumza/enhance';
import { byKeyboard } from './crumza/lib/motion';

// The slides playground: the window is written into the page at build time; this wires and plays it.
enhance();
const app = document.getElementById('slides');
if (app) wireSlides(app, { instant: byKeyboard });
