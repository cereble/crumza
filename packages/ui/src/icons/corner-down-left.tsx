import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Corner down left. */
export function CornerDownLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="corner-down-left">
      <g data-part="bend">
        <path data-fill="ink" d="M19 6.58V9.27C19 13.32 17.32 15 13.27 15H7.91" />
        <g data-part="tail">
          <path data-fill="ink" d="M19 3.5V7" />
        </g>
        <g data-part="tip">
          <path data-fill="ink" d="M9.73 15H4.86" />
          <path
            data-fill="ink"
            d="M9.64 9.78C7.8 11.27 6.41 12.5 5.12 13.82C4.27 14.69 4.27 15.31 5.12 16.18C6.41 17.5 7.8 18.73 9.64 20.22"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M9.64 9.78C7.8 11.27 6.41 12.5 5.12 13.82C4.27 14.69 4.27 15.31 5.12 16.18C6.41 17.5 7.8 18.73 9.64 20.22L10.865 20.22C10.865 19.07 10.05 17.88 10.05 16.96C10.05 16.44 10.24 16.225 10.61 16.225V13.775C10.24 13.775 10.05 13.56 10.05 13.04C10.05 12.12 10.865 10.93 10.865 9.78Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
