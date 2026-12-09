import { wireSheets } from '../../site/src/apps/sheets.ts';
import { enhance } from './crumza/enhance';

// The sheets playground: the window is written into the page at build time; this wires and plays it.
enhance();
const app = document.getElementById('sheets');
if (app) wireSheets(app);
