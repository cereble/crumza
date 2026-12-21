import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Profile card. */
export function ProfileCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="profile-card">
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
