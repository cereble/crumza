import { wireDesign } from '../../site/src/apps/design.ts';
import { enhance } from './crumza/enhance';

// The design tool playground: the window is written into the page at build time; this wires and plays it.
enhance();
const app = document.getElementById('design');
if (app) wireDesign(app);
