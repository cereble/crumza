import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** List ordered. */
export function ListOrderedIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="list-ordered">
      <g data-part="one">
        <path data-fill="ink" d="M3.08 4.92c.61-.28 1.18-.78 1.66-1.23.44-.41.79-.31.79.25v5.62M3.81 9.55h3.46" />
      </g>
      <g data-part="two">
        <path
          data-fill="ink"
          d="M2.7 15.08c.49-.67 1.22-1.03 2.38-1.03 1.47 0 2.4.68 2.4 1.74 0 1.48-1.72 2.03-2.98 3.03-1.16.91-1.53 1.69-1.16 1.69h4.25"
        />
      </g>
      <g data-part="top-line">
        <path data-fill="ink" d="M11.28 6.5H20.84" />
      </g>
      <g data-part="bottom-line">
        <path data-fill="ink" d="M11.28 17.32H18.18" />
      </g>
    </AnimatedIcon>
  );
}
