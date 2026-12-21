import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Iris scan. */
export function IrisScanIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="iris-scan">
      <path
        data-fill="solid"
        d="M6.7 12C6.7 10.95 8.75 7.77 12 7.77S17.3 10.95 17.3 12S15.25 16.23 12 16.23S6.7 13.05 6.7 12Z"
      />
      <path data-fill="hole" fill="currentColor" stroke="none" d="M12 10.5a1.5 1.5 0 1 1 0 3a1.5 1.5 0 1 1 0-3Z" />
      <path
        data-part="scope"
        data-fill="ink"
        d="M5.65 5.45C3.92 7.05 2.85 9.1 2.85 12S3.92 16.95 5.65 18.55M18.35 5.45C20.08 7.05 21.15 9.1 21.15 12S20.08 16.95 18.35 18.55"
      />
      <path data-part="sights" d="M12 2.45V4.49M12 19.51V21.55" />
    </AnimatedIcon>
  );
}
