import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Server. */
export function ServerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="server">
      <g data-part="send">
        <path
          data-fill="solid"
          d="M7.65 3.12H16.35C19.48 3.12 20.2 3.84 20.2 6.62S19.48 10.12 16.35 10.12H7.65C4.52 10.12 3.8 9.4 3.8 6.62S4.52 3.12 7.65 3.12Z"
        />
        <path data-fill="cutout" d="M14.35 6.62H16.75" />
      </g>
      <path
        data-part="request"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M7.68 5.24C8.716 5.24 9.08 5.599 9.08 6.62S8.716 8 7.68 8 6.28 7.641 6.28 6.62 6.644 5.24 7.68 5.24Z"
      />
      <g data-part="receive">
        <path
          data-fill="solid"
          d="M7.65 13.88H16.35C19.48 13.88 20.2 14.6 20.2 17.38S19.48 20.88 16.35 20.88H7.65C4.52 20.88 3.8 20.16 3.8 17.38S4.52 13.88 7.65 13.88Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M7.68 16C8.716 16 9.08 16.359 9.08 17.38S8.716 18.76 7.68 18.76 6.28 18.401 6.28 17.38 6.644 16 7.68 16Z"
        />
      </g>
      <path data-part="reply" data-fill="cutout" d="M14.35 17.38H16.75" />
    </AnimatedIcon>
  );
}
