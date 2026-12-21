import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Share. */
export function ShareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share">
      <path
        data-part="upper-link"
        data-fill="solid"
        d="M8.36 10.63L15.58 6.92M15.52 5.55c0 -1.7 1.04 -2.74 2.74 -2.74s2.74 1.04 2.74 2.74 -1.04 2.74 -2.74 2.74 -2.74 -1.04 -2.74 -2.74Z"
      />
      <path
        data-part="lower-link"
        data-fill="solid"
        d="M8.36 13.37L15.58 17.08M15.52 18.45c0 -1.7 1.04 -2.74 2.74 -2.74s2.74 1.04 2.74 2.74 -1.04 2.74 -2.74 2.74 -2.74 -1.04 -2.74 -2.74Z"
      />
      <path
        data-part="hub"
        data-fill="solid"
        d="M2.94 12c0 -1.7 1.04 -2.74 2.74 -2.74s2.74 1.04 2.74 2.74 -1.04 2.74 -2.74 2.74 -2.74 -1.04 -2.74 -2.74Z"
      />
    </AnimatedIcon>
  );
}
