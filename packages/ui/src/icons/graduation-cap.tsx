import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Graduation cap, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GraduationCapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap">
      <g data-part="whoosh">
        <path d="M8 21.5v2M12 22v3M16 21.5v2" />
      </g>
      <g data-part="sparks">
        <path d="M3 2.2v2.6M1.7 3.5h2.6" />
        <path d="M21 1.4v2.2M19.9 2.5h2.2" />
        <path d="M12 -1v2M11 0h2" />
      </g>
      <g data-part="cap">
        <path data-fill="solid" d="M6 12v4.5c0 1.7 2.7 3 6 3s6-1.3 6-3V12" />
        <path data-fill="knockout" d="M12 4.5 22 9.5 12 14.5 2 9.5z" />
        <g data-part="tassel">
          <path d="M22 9.5V14" />
          <path data-fill="solid" d="M22 14l-1.2 3.3h2.4z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Graduation cap 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GraduationCapIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap-2">
      <g data-part="ting">
        <path d="M22 0.1v2.8M20.6 1.5h2.8" />
        <path d="M1.5 11.4v2.2M0.4 12.5h2.2" />
      </g>
      <g data-part="bust">
        <path data-fill="solid" d="M4.5 21.5a7.5 4.5 0 0 1 15 0" />
        <g data-part="head">
          <path data-fill="solid" d="M8 8.5v2a4 4 0 0 0 8 0v-2" />
          <g data-part="cap">
            <path data-fill="knockout" d="M12 2 20.5 5.5 12 9 3.5 5.5z" />
            <g data-part="tassel">
              <path d="M20.5 5.5v5" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Graduation cap 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GraduationCapIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap-3">
      <g data-part="zoom">
        <path d="M9 20.5l-1 3M13 21.5l-1 3.5M17 20.5l-1 3" />
      </g>
      <g data-part="bit-a">
        <path d="M4.5 3.2v2.6M3.2 4.5h2.6" />
      </g>
      <g data-part="bit-b">
        <circle cx="19" cy="3.5" r="1" />
      </g>
      <g data-part="bit-c">
        <path d="M20 17.9v2.2M18.9 19h2.2" />
      </g>
      <g data-part="bit-d">
        <circle cx="4.5" cy="19.5" r="1" />
      </g>
      <g data-part="cap">
        <path
          data-fill="solid"
          d="M7.33 13.86L8.3 17.22C8.68 18.57 11.1 19.02 13.79 18.25C16.48 17.48 18.29 15.81 17.91 14.47L16.94 11.1"
        />
        <path data-fill="knockout" d="M10.21 5.75L20.1 7.6L12.69 14.4L2.8 12.56z" />
        <g data-part="tassel">
          <path d="M20.1 7.6L21.62 12.88" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
