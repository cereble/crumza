import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lock. */
export function LockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock">
      <g data-part="case">
        <g data-part="shackle">
          <path data-fill="ink" d="M7.48 9.42V7.51C7.48 4.47 9.04 2.88 12 2.88S16.52 4.47 16.52 7.51V9.42" />
        </g>
        <path
          data-fill="solid"
          d="M9.1 9.72H14.9C18.5 9.72 19.8 11.02 19.8 14.62V16.31C19.8 19.91 18.5 21.21 14.9 21.21H9.1C5.5 21.21 4.2 19.91 4.2 16.31V14.62C4.2 11.02 5.5 9.72 9.1 9.72Z"
        />
        <g data-part="keyhole">
          <path data-fill="cutout" d="M12 13.99V16.94" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
