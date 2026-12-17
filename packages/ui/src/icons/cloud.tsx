import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud">
      <g data-part="cloud">
        <path data-fill="solid" d="M7 18a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.4-1.5A4.25 4.25 0 0 1 17.5 18z" />
      </g>
      <g data-part="drop-1">
        <path d="M8 20v1.6" />
      </g>
      <g data-part="drop-2">
        <path d="M12 20.5v1.6" />
      </g>
      <g data-part="drop-3">
        <path d="M16 20v1.6" />
      </g>
      <g data-part="bolt">
        <path d="M12.8 13.5 10.8 17h2.6l-1.6 3.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-2">
      <g data-part="sun">
        <circle data-fill="solid" cx="7.5" cy="7" r="3" />
        <g data-part="rays">
          <path d="M4.11 10.39L2.97 11.53" />
          <path d="M2.7 7L1.1 7" />
          <path d="M4.11 3.61L2.97 2.47" />
          <path d="M7.5 2.2L7.5 0.6" />
          <path d="M10.89 3.61L12.03 2.47" />
          <path d="M12.3 7L13.9 7" />
        </g>
      </g>
      <g data-part="cloud">
        <path
          data-fill="solid"
          d="M9.74 20A3.24 3.24 0 0 1 9.31 13.55 4.32 4.32 0 0 1 17.52 12.47 3.06 3.06 0 0 1 17.3 20z"
        />
      </g>
      <g data-part="puff">
        <circle cx="22" cy="18.5" r="1" />
        <circle cx="4" cy="19" r="0.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-3">
      <g data-part="poof">
        <path d="M2 21.6h2M17 21.6h2.5M9 22.9h2.5" />
      </g>
      <g data-part="orbit">
        <g data-part="level">
          <g data-part="small">
            <path
              data-fill="solid"
              d="M14.83 9.1A2.03 2.03 0 0 1 14.56 5.07 2.7 2.7 0 0 1 19.69 4.39 1.91 1.91 0 0 1 19.55 9.1z"
            />
          </g>
        </g>
      </g>
      <g data-part="big">
        <path
          data-fill="solid"
          d="M6.01 20.5A3.51 3.51 0 0 1 5.54 13.51 4.68 4.68 0 0 1 14.43 12.34 3.32 3.32 0 0 1 14.2 20.5z"
        />
      </g>
    </AnimatedIcon>
  );
}
