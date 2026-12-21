import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Face in circle. */
export function FaceInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="face-in-circle">
      <path data-part="upper-left" d="M2.3775 8.4977A10.24 10.24 0 0 1 8.4977 2.3775" />
      <path data-part="upper-right" d="M15.5023 2.3775A10.24 10.24 0 0 1 21.6225 8.4977" />
      <path data-part="lower-left" d="M8.4977 21.6225A10.24 10.24 0 0 1 2.3775 15.5023" />
      <path data-part="lower-right" d="M21.6225 15.5023A10.24 10.24 0 0 1 15.5023 21.6225" />
      <g data-part="head">
        <path
          data-fill="solid"
          d="M12 6.32C16.14 6.32 17.68 7.86 17.68 12C17.68 16.14 16.14 17.68 12 17.68C7.86 17.68 6.32 16.14 6.32 12C6.32 7.86 7.86 6.32 12 6.32Z"
        />
        <g data-part="gaze">
          <path data-fill="cutout" d="M9.91 9.86V10.88" />
          <path data-fill="cutout" data-part="wink" d="M14.09 9.86V10.88" />
          <path
            data-fill="cutout"
            d="M9.91 13.64C10.42 14.25 11.15 14.59 12 14.59C12.85 14.59 13.58 14.25 14.09 13.64"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
