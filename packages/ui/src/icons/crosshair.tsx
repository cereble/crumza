import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crosshair. */
export function CrosshairIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crosshair">
      <path
        data-part="north"
        data-fill="ink"
        d="M8.3 4.275C9.35 3.74 10.45 3.48 12 3.48S14.65 3.74 15.7 4.275M12 3.48L12 6.88"
      />
      <path
        data-part="east"
        data-fill="ink"
        d="M19.725 8.3C20.26 9.35 20.52 10.45 20.52 12S20.26 14.65 19.725 15.7M20.52 12L17.12 12"
      />
      <path
        data-part="south"
        data-fill="ink"
        d="M15.7 19.725C14.65 20.26 13.55 20.52 12 20.52S9.35 20.26 8.3 19.725M12 20.52L12 17.12"
      />
      <path
        data-part="west"
        data-fill="ink"
        d="M4.275 15.7C3.74 14.65 3.48 13.55 3.48 12S3.74 9.35 4.275 8.3M3.48 12L6.88 12"
      />
      <path
        data-part="point"
        fill="currentColor"
        stroke="none"
        d="M12 10.45C13.06 10.45 13.55 10.94 13.55 12S13.06 13.55 12 13.55 10.45 13.06 10.45 12 10.94 10.45 12 10.45Z"
      />
    </AnimatedIcon>
  );
}
