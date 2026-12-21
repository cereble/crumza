import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fire. */
export function FireIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fire">
      <g data-part="fire">
        <path
          data-fill="solid"
          d="M12 15.58c-3.57 0-5.88-2.33-5.88-5.36 0-1.48.36-2.61 1.29-3.9.56 1.64 1.55 2.45 3.24 2.83-.49-3.48.37-5.6 3.22-6.87-.57 3.27 4.06 4.11 4.06 8.08 0 3.16-2.45 5.22-5.93 5.22Z"
        />
      </g>
      <g data-part="kindling">
        <path d="M4.03 17.42c5.36 1.72 10.64 2.78 15.94 4.05" />
      </g>
      <g data-part="log">
        <path d="M4.03 21.47c5.3-1.27 10.58-2.33 15.94-4.05" />
      </g>
      <g data-part="ember" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M4.06 6.38C5.04 8.01 4.54 10.55 3.13 10.55c-.69 0-1.02-.48-1.02-.99 0-1.14 1.67-1.52 1.95-3.18Z"
        />
      </g>
      <g data-part="spark" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M19.72 5.52c-.92 1.78-.34 3.55.84 3.55.57 0 .89-.42.89-.9 0-.98-1.38-1.31-1.73-2.65Z"
        />
      </g>
    </AnimatedIcon>
  );
}
