import { trackInput } from './crumza/lib/motion';
import { motionStage } from './motion/home-motion';
import { partsStage } from './motion/home-parts';
import { sourceStage } from './motion/home-source';
import { iconBand } from './motion/icon-band';
import { instrument } from './motion/instrument';
import { playground } from './motion/playground';
import { themeStage } from './motion/theme-stage';

// The home page's own code: the sculpture, the print studio, the chart, the player, the theme download and the icon wall. It loads
// on the home page alone, after site.js, so the kit is already wired. This bundle keeps its own copy of the input
// tracker, so start it now: the first key press then lands at once here too.
trackInput();
instrument();
playground();
themeStage();
motionStage();
partsStage();
iconBand();
sourceStage();
