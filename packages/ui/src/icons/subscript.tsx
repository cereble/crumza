import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Subscript. */
export function SubscriptIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="subscript">
      <path data-part="downstroke" data-fill="ink" d="M3.2 4.6L12.4 17.2" />
      <path data-part="upstroke" data-fill="ink" d="M3.2 17.2L12.4 4.6" />
      <path
        data-part="digit"
        data-fill="ink"
        d="M16.1 15.25C16.25 13.8 17.22 13.1 18.6 13.1C20.08 13.1 20.95 13.88 20.95 15.2C20.95 17.48 17.04 18.14 16.1 20.5H21"
      />
    </AnimatedIcon>
  );
}
