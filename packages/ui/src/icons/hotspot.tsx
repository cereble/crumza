import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hotspot. */
export function HotspotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hotspot">
      <g data-part="antenna">
        <path data-fill="ink" d="M12 14.05V11.85" />
      </g>
      <g data-part="near-band">
        <path data-fill="ink" d="M9.08 9.08c.99-.96 1.7-1.28 2.92-1.28s1.93.32 2.92 1.28" />
      </g>
      <g data-part="far-band">
        <path data-fill="ink" d="M5.83 6.23C7.92 4.24 9.39 3.7 12 3.7s4.08.54 6.17 2.53" />
      </g>
      <path
        data-fill="solid"
        d="M6.32 14.4h11.36c2.62 0 3.52.8 3.52 3.1s-.9 3.1-3.52 3.1H6.32c-2.62 0-3.52-.8-3.52-3.1s.9-3.1 3.52-3.1Z"
      />
      <path d="M6.5 21v.8M17.5 21v.8" />
      <path data-fill="cutout" d="M14.5 17.5h3" />
      <g data-part="power">
        <path data-fill="cutout" d="M6.4 17.5h.2" />
      </g>
      <g data-part="link">
        <path data-fill="cutout" d="M10.4 17.5h.2" />
      </g>
    </AnimatedIcon>
  );
}
