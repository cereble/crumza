import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sliders. */
export function SlidersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sliders">
      <g data-part="high-rail">
        <path d="M2.72 4.5H21.28" />
        <path
          data-part="high"
          data-fill="surface"
          d="M16.2 2.36C18.01 2.36 18.52 2.8 18.52 4.5S18.01 6.64 16.2 6.64S13.88 6.2 13.88 4.5S14.39 2.36 16.2 2.36Z"
        />
      </g>
      <g data-part="mid-rail">
        <path d="M2.72 12H21.28" />
        <path
          data-part="mid"
          data-fill="surface"
          d="M7.8 9.86C9.61 9.86 10.12 10.3 10.12 12S9.61 14.14 7.8 14.14S5.48 13.7 5.48 12S5.99 9.86 7.8 9.86Z"
        />
      </g>
      <g data-part="low-rail">
        <path d="M2.72 19.5H21.28" />
        <path
          data-part="low"
          data-fill="surface"
          d="M13.35 17.36C15.16 17.36 15.67 17.8 15.67 19.5S15.16 21.64 13.35 21.64S11.03 21.2 11.03 19.5S11.54 17.36 13.35 17.36Z"
        />
      </g>
    </AnimatedIcon>
  );
}
