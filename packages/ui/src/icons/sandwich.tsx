import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sandwich, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SandwichIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich">
      <g data-part="crumbs">
        <path d="M1.2 12.5h.01M1.8 15h.01M22.8 12.5h.01M22.2 15h.01" />
      </g>
      <g data-part="base">
        <rect data-fill="solid" x="3.5" y="16.3" width="17" height="4.2" rx="2" />
      </g>
      <g data-part="leaf">
        <path d="M3 13.4c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0 3-1.4 4.5 0 3 1.4 4.5 0" />
      </g>
      <g data-part="top">
        <g data-part="pick">
          <path d="M12 6.5V4.2" />
          <circle data-fill="solid" cx="12" cy="3" r="1" />
        </g>
        <rect data-fill="solid" x="3.5" y="6.5" width="17" height="4" rx="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Sandwich 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SandwichIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich-2">
      <g data-part="crumbs">
        <path d="M1 9.5h.01M2 6.5h.01M23 9.5h.01M22 6.5h.01" />
      </g>
      <g data-part="jig">
        <g data-part="base">
          <rect data-fill="solid" x="3.5" y="17.8" width="17" height="3.7" rx="1.8" />
        </g>
        <g data-part="leaf">
          <path d="M3 15c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0" />
        </g>
        <g data-part="top">
          <path data-fill="solid" d="M12 3.5 20.5 12h-17z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Sandwich 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SandwichIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich-3">
      <g data-part="glint">
        <path d="M4.5 3.8v2.4M3.3 5h2.4" />
        <path d="M20 18.4v2.2M18.9 19.5h2.2" />
      </g>
      <g data-part="sub">
        <path
          data-fill="solid"
          d="M6.39 19.28L21.11 10.78A3.5 3.5 0 0 1 19.83 15.56L11.17 20.56A3.5 3.5 0 0 1 6.39 19.28z"
        />
        <path
          data-part="zig"
          pathLength="1"
          d="M5.51 17.77L6.61 15.4L9.19 15.64L10.29 13.28L12.88 13.52L13.97 11.15L16.56 11.39L17.65 9.03L20.24 9.27"
        />
        <g data-part="lid">
          <path data-fill="solid" d="M3.89 14.95A4 4 0 0 1 5.35 9.49L13.15 4.99A4 4 0 0 1 18.61 6.45z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
