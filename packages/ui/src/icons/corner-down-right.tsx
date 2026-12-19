import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Corner down right. */
export function CornerDownRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="corner-down-right">
      <g data-part="elbow">
        <path data-fill="ink" d="M5 6.58V9.27C5 13.32 6.68 15 10.73 15H16.09" />
        <g data-part="tail">
          <path data-fill="ink" d="M5 3.5V7" />
        </g>
        <g data-part="head">
          <path data-fill="ink" d="M14.27 15H19.14" />
          <path
            data-fill="ink"
            d="M14.36 9.78C16.2 11.27 17.59 12.5 18.88 13.82C19.73 14.69 19.73 15.31 18.88 16.18C17.59 17.5 16.2 18.73 14.36 20.22"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M14.36 9.78C16.2 11.27 17.59 12.5 18.88 13.82C19.73 14.69 19.73 15.31 18.88 16.18C17.59 17.5 16.2 18.73 14.36 20.22L13.135 20.22C13.135 19.07 13.95 17.88 13.95 16.96C13.95 16.44 13.76 16.225 13.39 16.225V13.775C13.76 13.775 13.95 13.56 13.95 13.04C13.95 12.12 13.135 10.93 13.135 9.78Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
