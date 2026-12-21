import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan eye. */
export function ScanEyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye">
      <path
        data-part="left"
        data-fill="ink"
        d="M4.24 5.4V5.04Q4.24 2.68 6.6 2.68H8.06M4.24 18.6V18.96Q4.24 21.32 6.6 21.32H8.06"
      />
      <path
        data-part="right"
        data-fill="ink"
        d="M19.76 5.4V5.04Q19.76 2.68 17.4 2.68H15.94M19.76 18.6V18.96Q19.76 21.32 17.4 21.32H15.94"
      />
      <path
        data-fill="solid"
        d="M4.48 12C4.48 10.55 7.47 7.28 12 7.28S19.52 10.55 19.52 12S16.53 16.72 12 16.72S4.48 13.45 4.48 12Z"
      />
      <path
        data-part="pupil"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M12 10.24a1.76 1.76 0 1 1 0 3.52a1.76 1.76 0 1 1 0-3.52Z"
      />
    </AnimatedIcon>
  );
}
