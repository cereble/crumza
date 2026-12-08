import { enhance } from './crumza/enhance';
import { arrive } from './motion/arrive';
import { brand } from './motion/brand';
import { film } from './motion/film';
import { lab } from './motion/lab';
import { promises } from './motion/promises';
import { scales } from './motion/scales';
import { stage } from './motion/stage';
import { tones } from './motion/tones';
import { wall } from './motion/wall';

// The corners control starts on the page's corners before the kit is wired, so its plate lands on the right one.
wall();
enhance();
brand();
stage();
scales();
promises();
film();
lab();
tones();
arrive();
