import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Music. */
export function MusicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="music">
      <path
        data-part="beam"
        data-fill="ink"
        d="M9.14 8.6C9.14 6.55 9.78 6.19 11.48 5.77L17.12 4.38C18.97 3.92 19.7 4.46 19.7 6.32"
      />
      <g data-part="low" data-fill="ink">
        <path d="M9.14 8.6V17.23" />
        <path
          data-fill="solid"
          d="M9.14 17.23C9.14 19.25 7.97 20.48 5.95 20.48C4.38 20.48 3.41 19.65 3.41 18.14C3.41 16.18 4.67 14.96 6.59 14.96C8.19 14.96 9.14 15.79 9.14 17.23Z"
        />
      </g>
      <g data-part="high" data-fill="ink">
        <path d="M19.7 6.32V14.7" />
        <path
          data-fill="solid"
          d="M19.7 14.7C19.7 16.72 18.53 17.95 16.51 17.95C14.94 17.95 13.97 17.12 13.97 15.61C13.97 13.65 15.23 12.43 17.15 12.43C18.75 12.43 19.7 13.26 19.7 14.7Z"
        />
      </g>
    </AnimatedIcon>
  );
}
