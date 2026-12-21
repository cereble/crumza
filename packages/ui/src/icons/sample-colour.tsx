import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sample colour. */
export function SampleColourIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sample-colour">
      <path
        data-part="left"
        data-fill="solid"
        d="M4.75 17.34C6.39 17.34 6.76 17.71 6.76 19.35S6.39 21.36 4.75 21.36S2.74 20.99 2.74 19.35S3.11 17.34 4.75 17.34Z"
      />
      <path
        data-part="middle"
        data-fill="solid"
        d="M12 17.34C13.64 17.34 14.01 17.71 14.01 19.35S13.64 21.36 12 21.36S9.99 20.99 9.99 19.35S10.36 17.34 12 17.34Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M19.25 17.34C20.89 17.34 21.26 17.71 21.26 19.35S20.89 21.36 19.25 21.36S17.24 20.99 17.24 19.35S17.61 17.34 19.25 17.34Z"
      />
      <g data-part="tool">
        <path
          data-part="bulb"
          data-fill="solid"
          d="M12.833 6.853 13.652 5.374C14.859 3.197 15.854 2.948 17.507 3.864C19.16 4.781 19.477 5.756 18.27 7.934L17.451 9.412"
        />
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M12.92 6.901 11.737 9.035C10.835 10.662 11.933 11.487 11.67 12.931C11.512 13.793 12.265 14.21 12.912 13.619C13.997 12.632 15.278 13.125 16.18 11.498L17.363 9.364Z"
        />
        <path data-fill="ink" d="M11.267 5.985 19.016 10.28" />
        <circle data-part="sample" opacity="0" stroke="none" fill="currentColor" cx="13.823" cy="10.511" r="1" />
      </g>
    </AnimatedIcon>
  );
}
