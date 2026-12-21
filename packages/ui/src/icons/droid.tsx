import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Droid. */
export function DroidIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droid">
      <path data-part="left" d="M8.6 7.06L6.53 3.37" />
      <path data-part="right" d="M15.4 7.06L17.47 3.37" />
      <g data-part="shell">
        <path
          data-fill="solid"
          d="M2.86 14.85C2.86 9.38 5.69 6.91 12 6.91C18.31 6.91 21.14 9.38 21.14 14.85V16.8C21.14 19.89 20.08 20.95 16.99 20.95H7.01C3.92 20.95 2.86 19.89 2.86 16.8Z"
        />
        <path
          data-fill="hole"
          d="M9.51 10.57H14.49C17.04 10.57 17.92 11.45 17.92 14C17.92 16.55 17.04 17.43 14.49 17.43H9.51C6.96 17.43 6.08 16.55 6.08 14C6.08 11.45 6.96 10.57 9.51 10.57Z"
        />
      </g>
      <circle data-part="lens" data-fill="always" cx="12" cy="14" r="1.31" stroke="none" />
    </AnimatedIcon>
  );
}
