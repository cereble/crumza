import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Send, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SendIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send">
      <g data-part="trail">
        <path d="M3.5 20.5l3.6-3.6M2.6 15.4l2.3-2.3M8.6 21.4l2.3-2.3" />
      </g>
      <g data-part="plane">
        <path data-fill="solid" d="M20.6 3.4 3.95 9.55a.6.6 0 0 0-.03 1.12l6.48 2.93 2.93 6.48a.6.6 0 0 0 1.12-.03z" />
        <path data-fill="cutout" d="M10.4 13.6 20.6 3.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Send 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SendIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send-2">
      <g data-part="trail">
        <path d="M1 9h3.5M-.5 12h4M1 15h3.5" />
      </g>
      <g data-part="loop">
        <g data-part="dash">
          <path data-fill="solid" d="M3.7 4.5 20.5 12 3.7 19.5 6.8 12z" />
          <path data-fill="cutout" d="M6.8 12h13.7" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Send 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SendIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="send-3">
      <g data-part="ripple">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="orbit">
        <g data-part="reach">
          <path data-fill="hole" d="M7.8 8 17 12 7.8 16 9.6 12z" />
          <path data-fill="solid" d="M9.6 12H17" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
