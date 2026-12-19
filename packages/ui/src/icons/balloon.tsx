import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Balloon. */
export function BalloonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="balloon">
      <path data-part="string" d="M12 17.11C12 18.27 13.15 18.61 13.15 19.78C13.15 20.57 12.53 21.17 11.57 21.53" />
      <g data-part="body">
        <path
          data-fill="solid"
          d="M12 3.27C8.03 3.27 5.94 5.38 5.94 8.93C5.94 11.11 7.06 13.32 8.94 14.73C9.9 15.45 10.83 15.84 12 15.84C13.17 15.84 14.1 15.45 15.06 14.73C16.94 13.32 18.06 11.11 18.06 8.93C18.06 5.38 15.97 3.27 12 3.27Z"
        />
        <path data-fill="cutout" d="M9.11 8.79C9.23 7.48 9.91 6.59 11.17 6.39" />
        <path
          data-fill="always"
          stroke="none"
          d="M11.6 15.6L10.25 16.95C9.74 17.46 9.94 18.05 10.68 18.05H13.32C14.06 18.05 14.26 17.46 13.75 16.95L12.4 15.6Z"
        />
      </g>
    </AnimatedIcon>
  );
}
