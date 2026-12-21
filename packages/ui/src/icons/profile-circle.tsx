import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Profile circle. */
export function ProfileCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="profile-circle">
      <path data-part="rim" data-fill="solid" d="M12 2.36A9.64 9.64 0 1 0 12 21.64A9.64 9.64 0 1 0 12 2.36Z" />
      <g data-part="collar">
        <path data-fill="cutout" d="M6.16 19.64C6.71 16.66 8.69 15.24 12 15.24S17.29 16.66 17.84 19.64" />
        <path
          data-fill="cutout"
          strokeLinecap="butt"
          stroke="none"
          d="M6.33 18.99L5.94 20.99M17.67 18.99L18.06 20.99"
        />
      </g>
      <path
        data-part="face"
        data-fill="hole"
        d="M12 6.44C13.73 6.44 14.66 7.44 14.66 9.1C14.66 10.83 13.7 11.91 12 11.91C10.3 11.91 9.34 10.83 9.34 9.1C9.34 7.44 10.27 6.44 12 6.44Z"
      />
      <path data-part="near" data-fill="cutout" opacity="0" d="M8.55 8.75V10.29" />
      <path data-part="far" data-fill="cutout" opacity="0" d="M15.45 8.75V10.29" />
      <path data-part="grin" data-fill="cutout" opacity="0" d="M7.94 14.19C9.36 17.33 14.64 17.33 16.06 14.19" />
    </AnimatedIcon>
  );
}
