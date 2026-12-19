import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Message alert. */
export function MessageAlertIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="message-alert">
      <path
        data-part="balloon"
        data-fill="solid"
        d="M12 2.9C4.98 2.9 2.48 5 2.48 10.99 2.48 14.03 3.14 16 5.32 17.43 6.29 18.07 5.7 19.14 5.48 20.24 5.31 21.07 5.82 21.5 6.67 21.25 9.25 20.48 9.93 19.09 12.5 19.09 19.1 19.09 21.52 16.87 21.52 10.99 21.52 5 19.02 2.9 12 2.9Z"
      />
      <g data-part="mark">
        <path data-fill="cutout" d="M12 6.72V11.27" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="15.28" r="1.31" />
      </g>
    </AnimatedIcon>
  );
}
