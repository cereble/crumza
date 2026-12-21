import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield check. */
export function ShieldCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check">
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M3.73 9.04C3.73 6.35 3.93 5.16 6.47 4.92C9.96 4.59 10.33 2.94 12 2.94S14.04 4.59 17.53 4.92C20.07 5.16 20.27 6.35 20.27 9.04C20.27 14.04 19.05 16.98 13.99 20.24Q12 21.56 10.01 20.24C4.95 16.98 3.73 14.04 3.73 9.04Z"
        />
        <path
          data-part="shackle"
          data-fill="cutout"
          opacity="0"
          d="M9.8 11.48V9.97C9.8 8.69 10.6 7.94 12 7.94S14.2 8.69 14.2 9.97V11.48"
        />
        <path
          data-part="case"
          data-fill="cutout"
          opacity="0"
          d="M8.45 11.48V13.6C8.45 15.24 8.92 15.8 10.16 15.8M13.84 15.8C15.08 15.8 15.55 15.24 15.55 13.6V11.48"
        />
        <path data-part="short" data-fill="cutout" d="M8.2 12.05L10.8 14.65" />
        <path data-part="long" data-fill="cutout" d="M10.8 14.65L15.82 9.63" />
      </g>
    </AnimatedIcon>
  );
}
