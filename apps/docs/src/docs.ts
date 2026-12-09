import { wireDocs } from '../../site/src/apps/docs.ts';
import { enhance } from './crumza/enhance';

// The docs playground: the window is written into the page at build time; this wires and plays it.
enhance();
const app = document.getElementById('docs');
if (app) wireDocs(app);
