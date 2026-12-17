import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Headphones, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HeadphonesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="headphones">
      <g data-part="wave-l">
        <path d="M1.4 14.6a4 4 0 0 0 0 4.8" />
      </g>
      <g data-part="wave-r">
        <path d="M22.6 14.6a4 4 0 0 1 0 4.8" />
      </g>
      <g data-part="phones">
        <path d="M5.5 13.5V12a6.5 6.5 0 0 1 13 0v1.5" />
        <g data-part="cup-l">
          <rect data-fill="solid" x="3.5" y="13.5" width="4" height="7" rx="1.75" />
        </g>
        <g data-part="cup-r">
          <rect data-fill="solid" x="16.5" y="13.5" width="4" height="7" rx="1.75" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
