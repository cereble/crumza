import { pageTransitions } from './crumza/lib/motion/transitions';

// The browser captures the incoming page on its first render. Only this
// small entry must be ready then. The rest of the site can load separately.
document.querySelector('.docs-preview')?.setAttribute('data-cz-detail', '/docs/components/');
pageTransitions();
