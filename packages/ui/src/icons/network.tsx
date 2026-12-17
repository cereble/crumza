import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Network, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NetworkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network">
      <g data-part="ripple">
        <circle cx="12" cy="13" r="3" />
      </g>
      <g data-part="net">
        <path data-part="l1" pathLength="1" d="M12 10V6" />
        <path data-part="l2" pathLength="1" d="M9.65 14.9 6.05 17.75" />
        <path data-part="l3" pathLength="1" d="M14.35 14.9 17.95 17.75" />
        <g data-part="s1">
          <circle data-fill="solid" cx="12" cy="4" r="2" />
        </g>
        <g data-part="s2">
          <circle data-fill="solid" cx="4.5" cy="19" r="2" />
        </g>
        <g data-part="s3">
          <circle data-fill="solid" cx="19.5" cy="19" r="2" />
        </g>
        <g data-part="hub">
          <circle data-fill="solid" cx="12" cy="13" r="3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Network 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NetworkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network-2">
      <g data-part="jolt">
        <path d="M6 4.5H4M6 7H4.5M18 4.5h2M18 7h1.5" />
      </g>
      <g data-part="tree">
        <g data-part="hang">
          <path d="M12 8.5V12" />
          <path d="M5.5 15.5V14a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1.5" />
          <g data-part="box-l">
            <rect data-fill="solid" x="2.5" y="15.5" width="6" height="6" rx="1.5" />
            <g data-part="led-l">
              <path data-fill="cutout" d="M5.5 18.5h.01" />
            </g>
          </g>
          <g data-part="box-r">
            <rect data-fill="solid" x="15.5" y="15.5" width="6" height="6" rx="1.5" />
            <g data-part="led-r">
              <path data-fill="cutout" d="M18.5 18.5h.01" />
            </g>
          </g>
        </g>
        <g data-part="top">
          <rect data-fill="solid" x="8.5" y="2.5" width="7" height="6" rx="1.5" />
          <g data-part="led-t">
            <path data-fill="cutout" d="M11 5.5h2" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Network 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NetworkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network-3">
      <g data-part="mesh">
        <g data-part="ring-b">
          <circle cx="18" cy="4.5" r="2" />
        </g>
        <g data-part="ring-c">
          <circle cx="19" cy="16.5" r="2.5" />
        </g>
        <g data-part="ring-d">
          <circle cx="8" cy="19.5" r="2" />
        </g>
        <g data-part="ring-a">
          <circle cx="5.5" cy="7" r="3" />
        </g>
        <path d="M8.44 6.41L16.04 4.89M18.17 6.49L18.79 14.01M16.59 17.16L9.93 18.97M7.61 17.54L6.09 9.94M7.95 8.73L16.96 15.06" />
        <g data-part="a">
          <circle data-fill="solid" cx="5.5" cy="7" r="3" />
        </g>
        <g data-part="b">
          <circle data-fill="solid" cx="18" cy="4.5" r="2" />
        </g>
        <g data-part="c">
          <circle data-fill="solid" cx="19" cy="16.5" r="2.5" />
        </g>
        <g data-part="d">
          <circle data-fill="solid" cx="8" cy="19.5" r="2" />
        </g>
        <g data-part="packet">
          <circle data-fill="hole" cx="5.5" cy="7" r="1" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
