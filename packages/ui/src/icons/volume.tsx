import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Volume. */
export function VolumeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume">
      <path
        data-part="driver"
        data-fill="solid"
        d="M2.99 12C2.99 9.4 3.59 8.64 5.64 8.55 7.08 8.48 7.66 7.39 9.43 5.89 10.28 5.17 11.57 5.79 11.57 6.88V17.12C11.57 18.21 10.28 18.83 9.43 18.11 7.66 16.61 7.08 15.52 5.64 15.45 3.59 15.36 2.99 14.6 2.99 12Z"
      />
      <path data-part="pulse" data-fill="ink" d="M15.79 9.57C16.65 10.97 16.65 13.03 15.79 14.43" />
      <path data-part="resonance" data-fill="ink" d="M19.49 6.88C21.67 9.76 21.67 14.24 19.49 17.12" />
    </AnimatedIcon>
  );
}

/** Megaphone. */
export function VolumeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-2">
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

/** Volume levels. */
export function VolumeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-3">
      <path
        data-part="cone"
        data-fill="solid"
        d="M2.66 12C2.66 9.86 3.15 9.14 4.75 9.02 5.81 8.94 6.32 8.05 7.38 7.12 8.11 6.48 9.27 6.99 9.27 7.98V16.02C9.27 17.01 8.11 17.52 7.38 16.88 6.32 15.95 5.81 15.06 4.75 14.98 3.15 14.86 2.66 14.14 2.66 12Z"
      />
      <path data-part="low" data-fill="ink" d="M13.24 13.75V17.74" />
      <path data-part="middle" data-fill="ink" d="M17.2 10.34V17.74" />
      <path data-part="high" data-fill="ink" d="M21.16 6.22V17.74" />
    </AnimatedIcon>
  );
}
