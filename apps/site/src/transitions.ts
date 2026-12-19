import { pageTransitions } from './crumza/lib/motion/transitions';

// The browser captures the incoming page on its first render, so this small entry holds that render until it has run,
// and no longer: it loads async, so the first paint never waits for a long page to finish parsing. A component page's
// lead preview carries its data-cz-detail from the build, rather than from this script.
pageTransitions();
