import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Toggle right. */
export function ToggleRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="toggle-right">
      <g data-part="track">
        <path
          data-fill="solid"
          d="M8.5 5.6H15.5C19.5 5.6 22 7.9 22 12S19.5 18.4 15.5 18.4H8.5C4.5 18.4 2 16.1 2 12S4.5 5.6 8.5 5.6Z"
        />
        <g data-part="thumb">
          <path
            data-fill="hole"
            d="M15.6 9.12c1.98 0 2.88 .9 2.88 2.88s-.9 2.88 -2.88 2.88 -2.88 -.9 -2.88 -2.88 .9 -2.88 2.88 -2.88Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
