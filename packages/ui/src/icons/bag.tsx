import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bag, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bag">
      <g data-part="spark">
        <path d="M19.5 2.7v2.6M18.2 4h2.6" />
        <path d="M4.5 4.5v2M3.5 5.5h2" />
      </g>
      <g data-part="bag">
        <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
        <path data-fill="solid" d="M5 8.5h14l-.9 11.6a1.5 1.5 0 0 1-1.5 1.4H7.4a1.5 1.5 0 0 1-1.5-1.4z" />
        <path data-fill="cutout" d="M9 11.5h.01" />
        <path data-fill="cutout" d="M15 11.5h.01" />
      </g>
    </AnimatedIcon>
  );
}
