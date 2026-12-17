import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Truck, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TruckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="truck">
      <g data-part="wind">
        <path d="M1.5 8h-4M2.5 12.5h-5" />
      </g>
      <g data-part="skid">
        <path d="M21.1 18.96L22 17.4" />
        <path d="M21.54 19.4L23.1 18.5" />
        <path d="M21.7 20L23.5 20" />
      </g>
      <g data-part="truck">
        <g data-part="cab">
          <path
            data-fill="solid"
            d="M4.5 17.5H3a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1h9.5a1 1 0 0 1 1 1V9h3.6a1 1 0 0 1 .7.3l3.9 3.9a1 1 0 0 1 .3.7v2.6a1 1 0 0 1-1 1h-1.5"
          />
          <path d="M8.5 17.5h7" />
          <path data-fill="cutout" d="M13.5 9v8.5" />
          <path data-fill="cutout" d="M17 12.5h1.5" />
        </g>
        <circle data-fill="knockout" cx="6.5" cy="17.5" r="2" />
        <circle data-fill="knockout" cx="17.5" cy="17.5" r="2" />
      </g>
    </AnimatedIcon>
  );
}
