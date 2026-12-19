import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan. */
export function ScanIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan">
      <path
        data-part="left"
        data-fill="ink"
        d="M8.7 3.25C4.4 3.25 3.25 4.4 3.25 8.7M3.25 15.3C3.25 19.6 4.4 20.75 8.7 20.75"
      />
      <path
        data-part="right"
        data-fill="ink"
        d="M15.3 3.25C19.6 3.25 20.75 4.4 20.75 8.7M20.75 15.3C20.75 19.6 19.6 20.75 15.3 20.75"
      />
      <g data-part="beam">
        <path data-part="heel" data-fill="ink" d="M6.48 12H10.3" />
        <path data-part="tip" data-fill="ink" d="M10.3 12H17.52" />
      </g>
    </AnimatedIcon>
  );
}
