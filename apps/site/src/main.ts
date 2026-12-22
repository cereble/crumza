import { enhance } from './crumza/enhance';
import { glide } from './crumza/lib/motion';
import { docs, docsBefore } from './docs/client';
import { icons } from './docs/icons/client';
import { arrive } from './motion/arrive';
import { desk } from './motion/desk';
import { look } from './motion/look';
import { springLabs } from './motion/spring-lab';
import { search } from './search';
import { visits } from './visits';

// Every page's code. The home page adds home.js and the showcase showcase.js, each after this one.
visits();
docsBefore();
look();
enhance();
// The bar's plate follows the current place, which a pressed link moves before the next page loads. The phone tab bar
// has the kit's own (enhance wires it).
const nav = document.querySelector<HTMLElement>('.site-nav');
if (nav) {
  const plate = glide(nav, { items: 'a', hover: true, selected: () => nav.querySelector('[aria-current]') });
  new MutationObserver(() => plate.select()).observe(nav, { subtree: true, attributeFilter: ['aria-current'] });
}
search();
docs();
icons();
desk();
springLabs();
arrive();
