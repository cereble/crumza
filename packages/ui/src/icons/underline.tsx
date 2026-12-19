import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Underline. */
export function UnderlineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="underline">
      <path
        data-part="letter"
        data-fill="ink"
        d="M6.52 3.88V9.75C6.52 13.95 8 15.62 12 15.62S17.48 13.95 17.48 9.75V3.88"
      />
      <path data-part="bar" data-fill="ink" d="M4.84 20.4H19.16" />
    </AnimatedIcon>
  );
}
