import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scale. */
export function ScaleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scale">
      <path data-fill="ink" d="M12 2.87V21.1M8.35 21.42Q12 20.9 15.65 21.42" />
      <path data-part="beam" data-fill="ink" d="M4.8 6C7.2 6 8.7 5.7 12 5.7S16.8 6 19.2 6" />
      <g data-part="left-pan">
        <path d="M2.01 11.9C2.01 10.68 3.98 6 4.8 6S7.59 10.68 7.59 11.9" />
        <path
          data-fill="solid"
          d="M2.01 11.9C2.01 13.95 3.15 15.46 4.8 15.46S7.59 13.95 7.59 11.9Q4.8 11.52 2.01 11.9Z"
        />
      </g>
      <g data-part="right-pan">
        <path d="M16.41 11.9C16.41 10.68 18.38 6 19.2 6S21.99 10.68 21.99 11.9" />
        <path
          data-fill="solid"
          d="M16.41 11.9C16.41 13.95 17.55 15.46 19.2 15.46S21.99 13.95 21.99 11.9Q19.2 11.52 16.41 11.9Z"
        />
      </g>
    </AnimatedIcon>
  );
}
