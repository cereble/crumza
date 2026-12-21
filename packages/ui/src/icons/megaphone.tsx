import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Megaphone. */
export function MegaphoneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="megaphone">
      <g data-part="horn">
        <path
          data-fill="solid"
          d="M4.88 13.97L5.95 19.04C6.18 20.13 6.68 20.58 7.89 20.58C9.29 20.58 9.83 19.94 9.5 18.5L8.73 15.08"
        />
        <path
          data-fill="solid"
          d="M5.35 7.51C3.48 7.51 2.88 8.2 2.88 10.75S3.48 13.99 5.35 13.99C6.92 13.99 7.77 14.38 8.97 15.18L10.76 16.49C12.25 17.57 13.03 17.19 13.03 15.04V6.46C13.03 4.31 12.25 3.93 10.76 5.01L8.97 6.32C7.77 7.12 6.92 7.51 5.35 7.51Z"
        />
        <path data-fill="cutout" d="M6.32 8.64V12.86" />
        <g data-part="near">
          <path data-fill="ink" d="M16.84 8.46C17.68 9.79 17.68 11.71 16.84 13.04" />
        </g>
        <g data-part="far">
          <path data-fill="ink" d="M20.05 5.74C22.36 8.61 22.36 12.89 20.05 15.76" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
