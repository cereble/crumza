import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sun, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SunIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun">
      <g data-part="glints">
        <path d="M16.02 2.3h.01" />
        <path d="M21.7 7.98h.01" />
        <path d="M21.7 16.02h.01" />
        <path d="M16.02 21.7h.01" />
        <path d="M7.98 21.7h.01" />
        <path d="M2.3 16.02h.01" />
        <path d="M2.3 7.98h.01" />
        <path d="M7.98 2.3h.01" />
      </g>
      <g data-part="long">
        <path d="M12 5.5L12 2.5" />
        <path d="M18.5 12L21.5 12" />
        <path d="M12 18.5L12 21.5" />
        <path d="M5.5 12L2.5 12" />
      </g>
      <g data-part="short">
        <path d="M16.6 7.4L17.66 6.34" />
        <path d="M16.6 16.6L17.66 17.66" />
        <path d="M7.4 16.6L6.34 17.66" />
        <path d="M7.4 7.4L6.34 6.34" />
      </g>
      <g data-part="core">
        <circle data-fill="solid" cx="12" cy="12" r="4" />
      </g>
    </AnimatedIcon>
  );
}

/** Sun 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SunIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun-2">
      <g data-part="glow">
        <path d="M3.5 17a8.5 8.5 0 0 1 17 0" />
      </g>
      <g data-part="beams">
        <path d="M4.29 14.2L2.04 13.37" />
        <path d="M7.3 10.28L5.92 8.32" />
        <path d="M12 8.8L12 6.4" />
        <path d="M16.7 10.28L18.08 8.32" />
        <path d="M19.71 14.2L21.96 13.37" />
      </g>
      <g data-part="disc">
        <path data-fill="solid" d="M6.5 17a5.5 5.5 0 0 1 11 0" />
      </g>
      <path data-part="horizon" pathLength="1" d="M2.5 17h19" />
      <path data-part="sea" pathLength="1" d="M7 20.5h10" />
    </AnimatedIcon>
  );
}

/** Sun 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SunIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun-3">
      <g data-part="sol">
        <circle data-fill="solid" cx="17" cy="6.5" r="2.6" />
        <g data-part="beams">
          <path d="M12.9 6.5L11.4 6.5" />
          <path d="M14.1 3.6L13.04 2.54" />
          <path d="M17 2.4L17 0.9" />
          <path d="M19.9 3.6L20.96 2.54" />
          <path d="M21.1 6.5L22.6 6.5" />
          <path d="M19.9 9.4L20.96 10.46" />
        </g>
      </g>
      <g data-part="puff">
        <path d="M11.79 10.32L11.37 7.95" />
        <path d="M12.51 10.41L13.52 8.24" />
        <path d="M13.04 10.9L15.12 9.7" />
      </g>
      <g data-part="cloud">
        <path
          data-fill="knockout"
          d="M6.5 20.5a3.5 3.5 0 0 1-.3-6.98 4.5 4.5 0 0 1 8.6-.9A3.94 3.94 0 0 1 14.5 20.5z"
        />
      </g>
    </AnimatedIcon>
  );
}
