import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Match. */
export function MatchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="match">
      <g data-part="strike" opacity="0">
        <path
          data-fill="solid"
          d="M5 17.2h14c1.94 0 2.63.48 2.63 2.26s-.69 2.26-2.63 2.26H5c-1.94 0-2.63-.48-2.63-2.26S3.06 17.2 5 17.2Z"
        />
        <path data-fill="cutout" d="M6.02 20.73l1.67-2.54M11.16 20.73l1.67-2.54M16.3 20.73l1.67-2.54" />
      </g>
      <g data-part="match">
        <path data-fill="ink" d="M4.14 20.86 14.75 10.25" />
        <g data-part="head" opacity="0">
          <path
            data-fill="always"
            d="M12.79 12.21c-.93-.93-.88-2.05.45-3.38 1.18-1.18 2.49-1.41 3.46-.44.98.97.74 2.29-.44 3.47-1.33 1.32-2.54 1.28-3.47.35Z"
          />
        </g>
        <g data-part="fire">
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M14.75 15.69c-3.58 0-5.89-2.18-5.89-5.42 0-1.88.6-3.41 1.53-4.59.49 1.61 1.32 2.53 2.67 3.07-.17-3.49 1.1-5.44 4.04-6.53-.9 3.53 3.56 3.83 3.56 8.05 0 3.24-2.33 5.42-5.91 5.42Z"
          />
          <path data-fill="cutout" d="M14.47 12.24c1.71-.09 2.74-1.25 2.74-2.81" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
