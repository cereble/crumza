import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Superscript. */
export function SuperscriptIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="superscript">
      <path data-part="downstroke" data-fill="ink" d="M3.2 6.8L12.4 19.4" />
      <path data-part="upstroke" data-fill="ink" d="M3.2 19.4L12.4 6.8" />
      <path
        data-part="digit"
        data-fill="ink"
        d="M16.1 5.65C16.25 4.2 17.22 3.5 18.6 3.5C20.08 3.5 20.95 4.28 20.95 5.6C20.95 7.88 17.04 8.54 16.1 10.9H21"
      />
    </AnimatedIcon>
  );
}
