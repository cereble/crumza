import { enhance } from './crumza/enhance';
import { glide } from './crumza/lib/motion';
import { docs, docsBefore } from './docs/client';
import { arrive } from './motion/arrive';
import { desk } from './motion/desk';
import { look } from './motion/look';
import { springLabs } from './motion/spring-lab';

// Every page's code. The home page adds home.js and the showcase showcase.js, each after this one.
docsBefore();
look();
enhance();
const nav = document.querySelector<HTMLElement>('.site-nav');
if (nav) glide(nav, { items: 'a', hover: true, selected: () => nav.querySelector('[aria-current]') });
const mobile = document.querySelector<HTMLElement>('.site > .cz-tabbar');
if (mobile) glide(mobile, { items: 'a', selected: () => mobile.querySelector('[aria-current]'), hover: true });
docs();
desk();
springLabs();
arrive();
