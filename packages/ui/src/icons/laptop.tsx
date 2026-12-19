import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Laptop. */
export function LaptopIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="laptop">
      <g data-part="case">
        <path data-fill="solid" d="M4.53 15.8V8.42C4.53 5.02 5.51 4 8.95 4H15.05C18.49 4 19.47 5.02 19.47 8.42V15.8" />
        <path
          data-fill="ink"
          d="M4.14 15.8H19.86C21.16 15.8 21.49 16.27 20.91 17.43C19.86 19.53 18.85 20.05 15.56 20.05H8.44C5.15 20.05 4.14 19.53 3.09 17.43C2.51 16.27 2.84 15.8 4.14 15.8Z"
        />
      </g>
      <path data-part="status-left" data-fill="cutout" d="M8.3 7.65H10.9" />
      <path data-part="status-right" data-fill="cutout" d="M10.9 7.65H15.7" />
    </AnimatedIcon>
  );
}
