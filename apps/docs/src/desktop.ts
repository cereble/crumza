import { wireEditor } from '../../site/src/apps/editor.ts';
import { enhance } from './crumza/enhance';
import { setMode } from './crumza/lib/theme';

// The code editor playground: the window is written into the page at build time; this wires and plays it.
enhance();
const app = document.getElementById('editor');
if (app) wireEditor(app, { setMode: (mode) => void setMode(mode) });
