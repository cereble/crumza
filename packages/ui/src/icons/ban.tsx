import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ban. */
export function BanIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ban">
      <g data-part="sign">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="bar">
          <path d="M5.6 5.6L18.4 18.4" />
          <path
            data-fill="hole"
            stroke="none"
            d="M7.621 6.419L17.581 16.379A.85 .85 0 0 1 16.379 17.581L6.419 7.621A.85 .85 0 0 1 7.621 6.419Z"
          />
        </g>
        <circle
          data-part="ball"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="9.82"
          cy="12"
          r="1.33"
        />
      </g>
    </AnimatedIcon>
  );
}
