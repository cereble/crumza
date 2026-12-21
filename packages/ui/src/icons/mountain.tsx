import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mountain. */
export function MountainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain">
      <path
        data-part="summit"
        data-fill="solid"
        d="M10.3 5.65Q12 2.93 13.7 5.65L20.83 17.06C22 18.94 21.45 20 19.23 20H4.77C2.55 20 2 18.94 3.17 17.06Z"
      />
      <path data-part="left" data-fill="cutout" d="M7.28 12.72 8.8 13.66Q9.5 14.1 10.2 13.4L11.87 11.73" />
      <path data-part="right" data-fill="cutout" d="M16.53 12.41 15.9 12.8Q15.08 13.32 14.55 12.79L13.49 11.73" />
      <path data-part="ridge" data-fill="cutout" d="M10.23 13.37 11.91 11.69Q12.68 10.92 13.45 11.69L14.51 12.75" />
    </AnimatedIcon>
  );
}
