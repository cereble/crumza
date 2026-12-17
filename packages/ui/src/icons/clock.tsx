import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clock, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ClockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock">
      <g data-part="face">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="hour">
        <path data-fill="cutout" d="M12 12l3.5 2" />
      </g>
      <g data-part="minute">
        <path data-fill="cutout" d="M12 12V6.5" />
      </g>
      <g data-part="alarm">
        <path d="M5.2 3.6 3.6 5.2M18.8 3.6l1.6 1.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Clock 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ClockIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock-2">
      <g data-part="waves">
        <path d="M2.3 8.5c-1 1.6-1 3.4 0 5M21.7 8.5c1 1.6 1 3.4 0 5" />
      </g>
      <g data-part="clock">
        <g data-part="bell-l">
          <path d="M5.5 3 2.8 5.8" />
        </g>
        <g data-part="bell-r">
          <path d="M18.5 3l2.7 2.8" />
        </g>
        <path d="M7.6 18.8 6 21M16.4 18.8 18 21" />
        <circle data-fill="solid" cx="12" cy="13" r="7" />
        <g data-part="hour">
          <path data-fill="cutout" d="M12 13l2.4 1.6" />
        </g>
        <g data-part="minute">
          <path data-fill="cutout" d="M12 13V9.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Clock 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ClockIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock-3">
      <g data-part="whoosh">
        <path d="M2.5 8.5a10 10 0 0 1 4-5M21.5 15.5a10 10 0 0 1-4 5" />
      </g>
      <g data-part="glass">
        <path d="M5.5 3h13M5.5 21h13" />
        <path
          data-fill="solid"
          d="M7.5 3v3.5c0 2.3 3.2 3.7 3.2 5.5s-3.2 3.2-3.2 5.5V21h9v-3.5c0-2.3-3.2-3.7-3.2-5.5s3.2-3.2 3.2-5.5V3z"
        />
        <g data-part="sand">
          <path data-fill="cutout" d="M10 18.2h4" />
        </g>
        <g data-part="grain">
          <path data-fill="cutout" d="M12 11v2.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
