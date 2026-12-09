import type { Guide } from '../types.ts';
import { accessibility } from './accessibility.ts';
import { cli } from './cli.ts';
import { darkMode } from './dark-mode.ts';
import { html } from './html.ts';
import { installation } from './installation.ts';
import { introduction } from './introduction.ts';
import { motion } from './motion.ts';
import { react } from './react.ts';
import { tailwind } from './tailwind.ts';
import { theming } from './theming.ts';

/** The guides, in reading order. */
export const GUIDES: readonly Guide[] = [
  introduction,
  installation,
  tailwind,
  theming,
  darkMode,
  cli,
  react,
  html,
  motion,
  accessibility,
];
