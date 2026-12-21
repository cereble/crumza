import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bus front. */
export function BusFrontIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus-front">
      <path data-fill="ink" d="M7.5 18.52V21.45M16.5 18.52V21.45" />
      <g data-part="cab">
        <g data-part="left">
          <path d="M4.82 8.54C2.55 8.54 2.11 8.76 2.11 10.8V11.94" />
        </g>
        <g data-part="right">
          <path d="M19.18 8.54C21.45 8.54 21.89 8.76 21.89 10.8V11.94" />
        </g>
        <path
          data-fill="surface"
          d="M9.82 2.44H14.18C17.72 2.44 18.96 3.64 19.07 7.02L19.29 15.33C19.37 18.28 18.35 19.31 15.28 19.31H8.72C5.65 19.31 4.63 18.28 4.71 15.33L4.93 7.02C5.04 3.64 6.28 2.44 9.82 2.44Z"
        />
        <path data-fill="cutout" d="M9.37 5.11H14.63M7.71 16.66H9.01M14.99 16.66H16.29" />
        <path
          data-fill="solid"
          d="M4.94 8.14C7.88 7.52 16.12 7.52 19.06 8.14M4.88 13.37C7.3 14.09 16.7 14.09 19.12 13.37"
        />
        <path
          stroke="none"
          data-fill="hole"
          d="M9.91 7.71H14.09C16.01 7.71 17.32 8.18 17.32 9.95V11.65C17.32 13.51 16.05 13.91 14.09 13.91H9.91C7.95 13.91 6.68 13.51 6.68 11.65V9.95C6.68 8.18 7.99 7.71 9.91 7.71Z"
        />
        <g data-part="wiper">
          <path d="M12 13.91C10.92 13.04 10.06 12.3 9.41 11.11" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
