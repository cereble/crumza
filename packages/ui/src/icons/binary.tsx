import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Binary, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BinaryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary">
      <g data-part="top">
        <g data-part="z1">
          <rect x="5" y="3" width="5" height="7.5" rx="2.5" />
        </g>
        <g data-part="o1">
          <path d="M15 5l2-2v7.5" />
        </g>
      </g>
      <g data-part="bot">
        <g data-part="o2">
          <path d="M6 15.5l2-2V21" />
        </g>
        <g data-part="z2">
          <rect x="14" y="13.5" width="5" height="7.5" rx="2.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Binary 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BinaryIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary-2">
      <g data-part="burst">
        <path d="M16.36 1.47L17.13 -0.38" />
        <path d="M22.53 7.64L24.38 6.87" />
        <path d="M22.53 16.36L24.38 17.13" />
        <path d="M16.36 22.53L17.13 24.38" />
        <path d="M7.64 22.53L6.87 24.38" />
        <path d="M1.47 16.36L-0.38 17.13" />
        <path d="M1.47 7.64L-0.38 6.87" />
        <path d="M7.64 1.47L6.87 -0.38" />
      </g>
      <g data-part="disc">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
        <g data-part="orbit">
          <g data-part="lz">
            <rect data-fill="cutout" x="6.25" y="8" width="4.5" height="8" rx="2.25" />
          </g>
          <g data-part="lo">
            <path data-fill="cutout" d="M14 10l2.25-2v8" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Binary 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BinaryIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="binary-3">
      <g data-part="spark">
        <path d="M21.5 1.3v2.4M20.3 2.5h2.4" />
        <path d="M2 7.1v1.8M1.1 8h1.8" />
      </g>
      <g data-part="page">
        <path
          data-fill="solid"
          d="M5.5 2.5h9L20 8v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20V4a1.5 1.5 0 0 1 1.5-1.5z"
        />
        <path data-fill="cutout" d="M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4" />
        <g data-part="da">
          <path data-fill="cutout" d="M7.5 13.25l2-1.75V18" />
        </g>
        <g data-part="da2">
          <rect data-fill="cutout" x="7" y="11.5" width="3.5" height="6.5" rx="1.75" />
        </g>
        <g data-part="db">
          <rect data-fill="cutout" x="13" y="11.5" width="3.5" height="6.5" rx="1.75" />
        </g>
        <g data-part="db2">
          <path data-fill="cutout" d="M13.75 13.25l2-1.75V18" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
