import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan face. */
export function ScanFaceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face">
      <path
        data-part="brow"
        data-fill="ink"
        d="M3.18 8.28V7.48C3.18 4.28 4.28 3.18 7.48 3.18H8.28M15.72 3.18H16.52C19.72 3.18 20.82 4.28 20.82 7.48V8.28"
      />
      <path
        data-part="chin"
        data-fill="ink"
        d="M3.18 15.72V16.52C3.18 19.72 4.28 20.82 7.48 20.82H8.28M15.72 20.82H16.52C19.72 20.82 20.82 19.72 20.82 16.52V15.72"
      />
      <path data-part="left" data-fill="ink" d="M8.56 8.39Q8.3 9.5 8.56 10.61" />
      <path data-part="right" data-fill="ink" d="M15.44 8.39Q15.7 9.5 15.44 10.61" />
      <path data-part="grin" data-fill="ink" d="M8.55 14.72C9.47 15.96 10.52 16.48 12 16.48S14.53 15.96 15.45 14.72" />
    </AnimatedIcon>
  );
}
