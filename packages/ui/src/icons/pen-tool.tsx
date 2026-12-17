import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pen tool, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PenToolIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen-tool">
      <g data-part="pen">
        <g data-part="handle">
          <path d="M0.64 6.3L6.3 0.64" />
          <circle data-fill="solid" cx="-0.06" cy="7.01" r="1" />
          <circle data-fill="solid" cx="7.01" cy="-0.06" r="1" />
        </g>
        <path data-fill="solid" d="M3.47 3.47L14.43 6.65L16.2 11.96L11.96 16.2L6.65 14.43z" />
        <path data-fill="cutout" d="M6.65 6.65L9.13 9.13" />
        <g data-part="eye">
          <circle data-fill="hole" cx="10.19" cy="10.19" r="1.5" />
        </g>
        <g data-part="collar">
          <path data-fill="solid" d="M12.66 19.03L19.03 12.66L21.15 14.79L14.79 21.15z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pen tool 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PenToolIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen-tool-3">
      <path data-part="path" pathLength="1" d="M16.75 19.5C11 19.5 5 18.5 5 14" />
      <g data-part="node">
        <rect data-fill="solid" x="16.75" y="17.75" width="3.5" height="3.5" rx="0.75" />
      </g>
      <g data-part="ring">
        <circle cx="5" cy="14" r="2" />
      </g>
      <g data-part="spark">
        <path d="M2 7.8v2.4M0.8 9h2.4" />
        <path d="M9 19.5v2M8 20.5h2" />
      </g>
      <g data-part="nib">
        <path data-fill="solid" d="M5 14L11.72 12.23L13.13 8.7L10.3 5.87L6.77 7.28z" />
        <path data-fill="cutout" d="M7.47 11.53L9.6 9.4" />
        <path data-fill="solid" d="M11.01 3.75L15.25 7.99L17.02 6.22L12.78 1.98z" />
      </g>
    </AnimatedIcon>
  );
}
