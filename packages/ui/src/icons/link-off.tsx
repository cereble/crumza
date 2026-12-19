import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Link off. */
export function LinkOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link-off">
      <g data-part="joint">
        <path
          data-part="lower"
          data-fill="ink"
          d="M5.674 11.213L5.014 11.873C2.652 14.234 3.281 16.448 5.417 18.583C7.552 20.719 9.766 21.348 12.127 18.986L12.787 18.326"
        />
        <path
          data-part="upper"
          data-fill="ink"
          d="M18.326 12.787L18.986 12.127C21.348 9.766 20.719 7.552 18.583 5.417C16.448 3.281 14.234 2.652 11.873 5.014L11.213 5.674"
        />
        <path data-part="pin" data-fill="ink" opacity="0" d="M9.75 14.25L14.25 9.75" />
        <path data-part="slash" data-fill="ink" d="M4.46 4.46L19.54 19.54" />
      </g>
    </AnimatedIcon>
  );
}
