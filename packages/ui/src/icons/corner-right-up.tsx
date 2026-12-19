import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Corner right up. */
export function CornerRightUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="corner-right-up">
      <g data-part="bend">
        <path data-fill="ink" d="M6.2 19.26H8.89C13.093 19.26 14.81 17.543 14.81 13.34V7.91" />
        <g data-part="tail">
          <path data-fill="ink" d="M3.44 19.26H6.63" />
        </g>
        <g data-part="tip">
          <path data-fill="ink" d="M14.81 9.73V4.86" />
          <path
            data-fill="ink"
            d="M9.49 9.697C11.006 7.857 12.199 6.467 13.608 5.12C14.496 4.27 15.124 4.27 16.012 5.12C17.421 6.467 18.614 7.857 20.13 9.697"
          />
          <path
            data-fill="always"
            stroke="none"
            d="M16.39 6.67C15.87 6.15 15.66 6.24 15.66 6.89H13.96C13.96 6.24 13.75 6.15 13.23 6.67L14.81 4.7Z"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M9.49 9.697C11.006 7.857 12.199 6.467 13.608 5.12C14.496 4.27 15.124 4.27 16.012 5.12C17.421 6.467 18.614 7.857 20.13 9.697L20.13 10.922C18.98 10.922 17.69 10.107 16.77 10.107C16.25 10.107 16.035 10.297 16.035 10.668H13.585C13.585 10.297 13.37 10.107 12.85 10.107C11.93 10.107 10.64 10.922 9.49 10.922Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
