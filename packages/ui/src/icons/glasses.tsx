import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Glasses. */
export function GlassesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="glasses">
      <g data-part="left">
        <path d="M2.43 12.37 3.38 8.44C3.85 6.61 4.4 6.04 5.88 6.04" />
      </g>
      <g data-part="right">
        <path d="M21.57 12.37 20.62 8.44C20.15 6.61 19.6 6.04 18.12 6.04" />
      </g>
      <g data-part="frame">
        <path d="M10.1 13.64Q12 11.61 13.9 13.64" />
        <path
          data-fill="surface"
          d="M6.15 10.22C9.09 10.22 10.25 11.09 10.25 13.7C10.25 16.71 8.92 18.24 6.32 18.24C3.62 18.24 2.11 16.8 2.11 13.47C2.11 11.09 3.26 10.22 6.15 10.22Z"
        />
        <path
          data-fill="surface"
          d="M17.85 10.22C14.91 10.22 13.75 11.09 13.75 13.7C13.75 16.71 15.08 18.24 17.68 18.24C20.38 18.24 21.89 16.8 21.89 13.47C21.89 11.09 20.74 10.22 17.85 10.22Z"
        />
      </g>
      <g data-part="glint-l" opacity="0">
        <path data-fill="cutout" d="M5.72 14.88 6.76 13.36" />
      </g>
      <g data-part="glint-r" opacity="0">
        <path data-fill="cutout" d="M17.24 14.88 18.28 13.36" />
      </g>
    </AnimatedIcon>
  );
}
