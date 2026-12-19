import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Baseball. */
export function BaseballIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="baseball">
      <circle data-part="leather" data-fill="solid" cx="12" cy="12" r="9.22" />
      <g data-part="stitches">
        <path data-fill="cutout" d="M7.86 7.3C9.55 9.9 9.55 14.1 7.86 16.7M7.38 9.87l2.79.64M7.38 14.13l2.79-.64" />
        <path
          data-fill="cutout"
          d="M16.14 7.3C14.45 9.9 14.45 14.1 16.14 16.7M16.62 9.87l-2.79.64M16.62 14.13l-2.79-.64"
        />
      </g>
    </AnimatedIcon>
  );
}
