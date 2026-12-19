import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Atom. */
export function AtomIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="atom">
      <g data-part="orbits">
        <path data-fill="ink" d="M3.67 7.19A9.6166 5.0911 30 1 0 20.33 16.81A9.6166 5.0911 30 1 0 3.67 7.19Z" />
        <path data-fill="ink" d="M5.2 18.8A9.6166 5.0911 -45 1 0 18.8 5.2A9.6166 5.0911 -45 1 0 5.2 18.8Z" />
      </g>
      <circle data-fill="always" stroke="none" cx="12" cy="12" r="1.37" />
      <circle data-part="electron" data-fill="paper" cx="18.8" cy="5.2" r="1.59" />
    </AnimatedIcon>
  );
}
