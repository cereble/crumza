import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Person exclamation. */
export function PersonExclamationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="person-exclamation">
      <g data-part="figure">
        <g data-part="head">
          <path
            data-fill="solid"
            d="M8.88 2.65C10.59 2.65 11.57 3.67 11.57 5.26S10.57 7.99 8.88 7.99S6.19 6.85 6.19 5.26S7.17 2.65 8.88 2.65Z"
          />
        </g>
        <path
          data-fill="solid"
          d="M8.88 11.36C5.43 11.36 3.44 12.57 3.44 14.92C3.44 15.99 3.93 16.27 4.91 16.41Q5.82 16.54 5.92 17.42L6.14 19.28C6.32 20.79 6.9 21.14 8.88 21.14S11.44 20.79 11.62 19.28L11.84 17.42Q11.94 16.54 12.85 16.41C13.83 16.27 14.32 15.99 14.32 14.92C14.32 12.57 12.33 11.36 8.88 11.36Z"
        />
      </g>
      <g data-part="mark">
        <path data-fill="ink" d="M19 5.62V12.53" />
        <g data-part="dot">
          <circle data-fill="always" cx="19" cy="17.06" r="1.4" stroke="none" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
