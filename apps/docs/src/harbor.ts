import { wireDashboard } from '../../site/src/apps/dashboard.ts';
import { enhance } from './crumza/enhance';

// Harbor's playground: the window is written into the page at build time; this wires it.
enhance();
const app = document.getElementById('harbor');
if (app) wireDashboard(app);
