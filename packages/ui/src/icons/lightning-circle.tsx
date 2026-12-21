import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lightning circle. */
export function LightningCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightning-circle">
      <g data-part="cell">
        <circle data-fill="solid" cx="12" cy="12" r="9.52" />
        <g data-part="bolt">
          <path
            data-fill="hole"
            d="M13.05 6.56C13.75 5.84 14.45 6.21 14.21 7.19L13.76 9.03C13.56 9.85 13.98 10.35 14.82 10.35H15.59C16.94 10.35 17.26 11.04 16.32 12L10.95 17.44C10.25 18.16 9.55 17.79 9.79 16.81L10.24 14.97C10.44 14.15 10.02 13.65 9.18 13.65H8.41C7.06 13.65 6.74 12.96 7.68 12Z"
          />
        </g>
      </g>
      <g data-part="first" opacity="0">
        <path d="M13.956 1.938A10.25 10.25 0 0 1 21.692 15.337" />
        <g data-part="second" opacity="0">
          <path d="M19.736 18.725A10.25 10.25 0 0 1 4.264 18.725" />
        </g>
        <g data-part="third" opacity="0">
          <path d="M2.308 15.337A10.25 10.25 0 0 1 10.044 1.938" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
