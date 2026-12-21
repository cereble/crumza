import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Boat. */
export function BoatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="boat">
      <g data-part="boat">
        <path d="M9.57 5.86 7.64 2.63M7.29 5.86Q5.88 5.86 4.8 6.14" />
        <path d="M5.56 11.605 7.29 5.86H10.14C12.29 5.86 13.48 6.373 15.02 7.91L17.24 10.126M10.14 5.86Q10.42 8.67 11.5 11.177" />
        <path
          data-fill="solid"
          d="M4.16 11.62C10.6 11.62 15.41 10.69 19.6 9.51C20.96 9.13 21.29 9.61 20.73 10.89C18.9 15.05 16.22 17.03 11.57 17.03H7.58C5.27 17.03 4.66 16.62 3.9 14.83L3.24 13.33C2.7 12.1 2.86 11.62 4.16 11.62Z"
        />
        <path data-fill="cutout" d="M7.23 14.27h.61M10.98 14.04q1.47-.1 2.75-.33" />
      </g>
      <g data-part="wake">
        <path d="M3.1 21.21C4.8 21.21 5.61 20.07 7.55 20.07C9.28 20.07 9.92 21.21 11.18 21.21" />
      </g>
      <g data-part="crest">
        <path d="M14.62 20.62C17.08 19.3 18.08 21.21 20.87 21.21" />
      </g>
    </AnimatedIcon>
  );
}
