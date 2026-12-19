import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Corner left up. */
export function CornerLeftUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="corner-left-up">
      <g data-part="bend">
        <path data-fill="ink" d="M17.8 19.26H15.11C10.907 19.26 9.19 17.543 9.19 13.34V7.91" />
        <g data-part="tail">
          <path data-fill="ink" d="M20.56 19.26H17.37" />
        </g>
        <g data-part="tip">
          <path data-fill="ink" d="M9.19 9.73V4.86" />
          <path
            data-fill="ink"
            d="M14.51 9.697C12.994 7.857 11.801 6.467 10.392 5.12C9.504 4.27 8.876 4.27 7.988 5.12C6.579 6.467 5.386 7.857 3.87 9.697"
          />
          <path
            data-fill="always"
            stroke="none"
            d="M7.61 6.67C8.13 6.15 8.34 6.24 8.34 6.89H10.04C10.04 6.24 10.25 6.15 10.77 6.67L9.19 4.7Z"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M14.51 9.697C12.994 7.857 11.801 6.467 10.392 5.12C9.504 4.27 8.876 4.27 7.988 5.12C6.579 6.467 5.386 7.857 3.87 9.697L3.87 10.922C5.02 10.922 6.31 10.107 7.23 10.107C7.75 10.107 7.965 10.297 7.965 10.668H10.415C10.415 10.297 10.63 10.107 11.15 10.107C12.07 10.107 13.36 10.922 14.51 10.922Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
