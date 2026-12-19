import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ice cream. */
export function IceCreamIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ice-cream">
      <g data-part="cone">
        <path
          data-fill="solid"
          d="M6.92 12.16L10.24 19.28C10.84 20.57 11.16 21.08 12 21.08C12.84 21.08 13.16 20.57 13.76 19.28L17.08 12.16"
        />
      </g>
      <path
        data-part="drop"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M18.3 10.49C18.06 10.49 17.15 12.12 17.15 12.88C17.15 13.65 17.57 14.15 18.3 14.15C19.03 14.15 19.45 13.65 19.45 12.88C19.45 12.12 18.54 10.49 18.3 10.49Z"
      />
      <g data-part="scoop">
        <path
          data-fill="surface"
          d="M6.27 7.92C6.54 4.64 8.51 2.77 12 2.77C15.49 2.77 17.49 4.82 17.73 7.92C17.76 8.32 17.87 8.47 18.25 8.64C19.32 9.12 19.85 9.84 19.85 11.03C19.85 12.42 18.93 13.26 17.62 13.26C16.04 13.26 15.38 12.4 14.09 12.4C12.51 12.4 11.85 13.96 10.22 13.96C8.45 13.96 7.91 12.92 6.34 12.92C5.03 12.92 4.15 12.15 4.15 10.89C4.15 9.68 4.74 9.13 5.75 8.64C6.12 8.46 6.24 8.32 6.27 7.92Z"
        />
        <path
          data-fill="cutout"
          d="M8.9 13.74C9.27 13.87 9.69 13.96 10.22 13.96C11.85 13.96 12.51 12.4 14.09 12.4C14.53 12.4 14.89 12.5 15.25 12.63"
        />
        <path data-fill="cutout" d="M9.57 7.9C9.78 6.8 10.47 6.16 11.49 6.06" />
      </g>
    </AnimatedIcon>
  );
}
