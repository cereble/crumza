import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Router. */
export function RouterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="router">
      <g data-part="west">
        <path data-fill="ink" d="M5.2 13.24V4.42" />
      </g>
      <g data-part="east">
        <path data-fill="ink" d="M18.8 13.24V4.42" />
      </g>
      <g data-part="wave">
        <path data-fill="ink" d="M9.06 6.22C10.64 4.4 13.36 4.4 14.94 6.22" />
      </g>
      <g data-part="source">
        <path data-fill="ink" d="M11.88 9.18h.24" />
      </g>
      <path
        data-fill="solid"
        d="M6.4 13.25h11.2c2.75 0 3.7.96 3.7 3.75s-.95 3.75-3.7 3.75H6.4C3.65 20.75 2.7 19.79 2.7 17s.95-3.75 3.7-3.75Z"
      />
      <g data-part="send">
        <path data-fill="cutout" d="M6.41 17h.19" />
      </g>
      <g data-part="receive">
        <path data-fill="cutout" d="M9.91 17h.19" />
      </g>
      <path data-fill="cutout" d="M14 17h3.5" />
    </AnimatedIcon>
  );
}
