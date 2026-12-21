import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paint tray. */
export function PaintTrayIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paint-tray">
      <path
        data-part="brush"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        d="M4.02 12.16C4.01 11.87 4.2 11.78 4.49 11.81C5.82 11.96 6.23 10.34 7.87 10.34C8.98 10.34 9.64 11.01 9.64 11.91C9.64 13.08 8.56 13.68 7.08 13.68C5.42 13.68 4.03 13.03 4.02 12.16ZM11.14 11.46C11.14 11.11 11.32 10.97 11.7 11C14.06 11.16 17.03 11.32 19.21 11.55C19.97 11.63 19.97 12.37 19.21 12.45C17.03 12.68 14.06 12.84 11.7 13C11.32 13.03 11.14 12.89 11.14 12.54Z"
      />
      <g data-part="upper">
        <path
          data-fill="solid"
          d="M6.62 1.98H17.38C20.18 1.98 21.12 3 21.12 5.57V6.04C21.12 7.606 20.626 8.1 19.06 8.1H4.94C3.374 8.1 2.88 7.606 2.88 6.04V5.57C2.88 3 3.82 1.98 6.62 1.98Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="7.07" cy="5.04" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="5.04" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="16.93" cy="5.04" r="1.25" />
      </g>
      <g data-part="lower">
        <path
          data-fill="solid"
          d="M6.62 22.02H17.38C20.18 22.02 21.12 21 21.12 18.43V17.96C21.12 16.394 20.626 15.9 19.06 15.9H4.94C3.374 15.9 2.88 16.394 2.88 17.96V18.43C2.88 21 3.82 22.02 6.62 22.02Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="7.07" cy="18.96" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="18.96" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="16.93" cy="18.96" r="1.25" />
      </g>
    </AnimatedIcon>
  );
}
