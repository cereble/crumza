import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Download. */
export function DownloadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="download">
      <path
        data-part="dock"
        data-fill="ink"
        d="M3.2 14.82C3.2 19.84 4.26 20.74 9.18 20.74h5.64c4.92 0 5.98-.9 5.98-5.92"
      />
      <path data-part="left" data-fill="ink" d="M12 14.2l-4.44-4.44" />
      <path data-part="right" data-fill="ink" d="M12 14.2l4.44-4.44" />
      <path data-part="shaft" data-fill="ink" d="M12 14.2V3.64" />
    </AnimatedIcon>
  );
}
