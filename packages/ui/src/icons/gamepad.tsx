import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gamepad, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GamepadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gamepad">
      <g data-part="rumble">
        <path d="M1 5.5 2.5 7M23 5.5 21.5 7M.2 10.5h1.6M23.8 10.5h-1.6" />
      </g>
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M7 6.5h10a5 5 0 0 1 4.9 4l.9 4.5a2.8 2.8 0 0 1-5 2.2L16.5 15.5h-9L6.2 17.2a2.8 2.8 0 0 1-5-2.2l.9-4.5a5 5 0 0 1 4.9-4z"
        />
        <g data-part="dpad">
          <path data-fill="cutout" d="M7.5 9.25v3.5M5.75 11h3.5" />
        </g>
        <g data-part="btn-a">
          <circle data-fill="hole" cx="15.25" cy="12" r="0.6" />
        </g>
        <g data-part="btn-b">
          <circle data-fill="hole" cx="18" cy="10" r="0.6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
