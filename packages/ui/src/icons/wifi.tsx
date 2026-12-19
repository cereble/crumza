import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wi-Fi. */
export function WifiIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi">
      <g data-part="point">
        <path data-fill="bead" d="M11.19 19.25c0-.58.23-.81.81-.81s.81.23.81.81-.23.81-.81.81-.81-.23-.81-.81Z" />
      </g>
      <g data-part="far">
        <path data-fill="ink" d="M2.55 8.57C5.63 5.53 7.96 4.66 12 4.66s6.37.87 9.45 3.91" />
      </g>
      <g data-part="middle">
        <path data-fill="ink" d="M5.66 12.02C7.75 9.97 9.2 9.33 12 9.33s4.25.64 6.34 2.69" />
      </g>
      <g data-part="near">
        <path data-fill="ink" d="M8.75 15.45c1.03-1.03 1.89-1.5 3.25-1.5s2.22.47 3.25 1.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Signal. */
export function WifiIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi-2">
      <g data-part="beacon">
        <path data-fill="bead" d="M11.36 12c0-.46.18-.64.64-.64s.64.18.64.64-.18.64-.64.64-.64-.18-.64-.64Z" />
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M9 8.55C7.8 9.69 7.4 10.49 7.4 12s.4 2.31 1.6 3.45" />
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M15 8.55c1.2 1.14 1.6 1.94 1.6 3.45s-.4 2.31-1.6 3.45" />
      </g>
      <g data-part="left-edge">
        <path data-fill="ink" d="M6.12 5.15C4.02 7.29 3.25 8.96 3.25 12s.77 4.71 2.87 6.85" />
      </g>
      <g data-part="right-edge">
        <path data-fill="ink" d="M17.88 5.15c2.1 2.14 2.87 3.81 2.87 6.85s-.77 4.71-2.87 6.85" />
      </g>
    </AnimatedIcon>
  );
}

/** Hotspot. */
export function WifiIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi-3">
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
