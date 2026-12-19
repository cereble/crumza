import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heading. */
export function HeadingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heading">
      <path
        data-part="left-stem"
        data-fill="ink"
        d="M4.48 4.1Q6.52 3.9 8.56 4.1M6.52 4V20M4.48 19.9Q6.52 20.1 8.56 19.9"
      />
      <path data-part="crossbar" data-fill="ink" d="M6.52 12H17.48" />
      <path
        data-part="right-stem"
        data-fill="ink"
        d="M15.44 4.1Q17.48 3.9 19.52 4.1M17.48 4V20M15.44 19.9Q17.48 20.1 19.52 19.9"
      />
    </AnimatedIcon>
  );
}
