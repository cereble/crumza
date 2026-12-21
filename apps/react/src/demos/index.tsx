import type { FunctionComponent } from 'react';
import { demos as actions } from './actions.tsx';
import { demos as dialogs } from './dialogs.tsx';
import { demos as display } from './display.tsx';
import { demos as fields } from './fields.tsx';
import { demos as forms } from './forms.tsx';
import { demos as menus } from './menus.tsx';
import { demos as navigation } from './navigation.tsx';
import { demos as overlayEdges } from './overlay-edges.tsx';
import { demos as overlays } from './overlays.tsx';
import { demos as selects } from './selects.tsx';

export interface Demo {
  /** The component's name; its section on the page gets it as id. */
  readonly name: string;
  readonly Demo: FunctionComponent;
}

// One list per family of components, each in its own file.
export const demos: readonly Demo[] = [
  ...actions,
  ...forms,
  ...selects,
  ...fields,
  ...navigation,
  ...overlays,
  ...menus,
  ...dialogs,
  ...overlayEdges,
  ...display,
];
