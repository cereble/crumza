import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User round. */
export function UserRoundIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round">
      <path data-part="head" data-fill="solid" d="M12 2.29A4.62 4.62 0 1 1 12 11.53A4.62 4.62 0 1 1 12 2.29Z" />
      <path
        data-part="shoulders"
        data-fill="solid"
        d="M12 14.97C16.73 14.97 19.82 16.72 19.82 19.12C19.82 20.88 18.31 21.18 12 21.18C5.69 21.18 4.18 20.88 4.18 19.12C4.18 16.72 7.27 14.97 12 14.97Z"
      />
      <path
        data-part="eyes"
        opacity="0"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        d="M10.37 5.59C11.03 5.59 11.28 6.06 11.28 7.05C11.28 8.04 11.03 8.5 10.37 8.5C9.7 8.5 9.45 8.04 9.45 7.05C9.45 6.06 9.7 5.59 10.37 5.59ZM13.63 5.59C14.3 5.59 14.55 6.06 14.55 7.05C14.55 8.04 14.3 8.5 13.63 8.5C12.97 8.5 12.72 8.04 12.72 7.05C12.72 6.06 12.97 5.59 13.63 5.59Z"
      />
    </AnimatedIcon>
  );
}

/** Profile card. */
export function UserRoundIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round-2">
      <g data-part="card">
        <path
          data-fill="solid"
          d="M8.91 2.98H15.09C20.03 2.98 21.59 4.55 21.59 9.46V14.54C21.59 19.45 20.03 21.02 15.09 21.02H8.91C3.97 21.02 2.41 19.45 2.41 14.54V9.46C2.41 4.55 3.97 2.98 8.91 2.98Z"
        />
        <circle data-part="head" data-fill="hole" cx="12" cy="8.66" r="2.64" />
        <path
          data-part="shoulders"
          data-fill="hole"
          d="M12 14.3C14.28 14.3 16.12 15.42 16.12 16.91C16.12 17.83 15.11 17.96 12 17.96C8.89 17.96 7.88 17.83 7.88 16.91C7.88 15.42 9.72 14.3 12 14.3Z"
        />
        <path data-part="name" data-fill="cutout" opacity="0" d="M14.31 9.51h3.99" />
        <path data-part="details" data-fill="cutout" opacity="0" d="M14.31 12.92h2.29" />
      </g>
    </AnimatedIcon>
  );
}

/** Verified profile. */
export function UserRoundIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round-3">
      <circle data-part="head" data-fill="solid" cx="9.06" cy="7.02" r="3.93" />
      <path
        data-part="shoulders"
        data-fill="solid"
        d="M9.06 14.11C13.26 14.11 15.82 16.1 15.82 19.04C15.82 20.76 14.17 21.19 9.06 21.19C3.95 21.19 2.3 20.76 2.3 19.04C2.3 16.1 4.86 14.11 9.06 14.11Z"
      />
      <g data-part="check">
        <path data-fill="ink" d="M17.47 12.16C17.86 12.16 18.11 11.94 18.5 11.54C19.71 10.3 20.61 9.25 21.58 8.1" />
        <path
          data-part="tail"
          data-fill="ink"
          d="M17.47 12.16C17.08 12.16 16.81 11.9 16.47 11.54Q15.87 10.9 15.33 10.25"
        />
      </g>
    </AnimatedIcon>
  );
}
