import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gauge. */
export function GaugeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gauge">
      <circle data-fill="solid" cx="12" cy="13.16" r="2.36" />
      <path data-part="low" data-fill="ink" d="M5.379 19.227A8.98 8.98 0 0 1 3.143 14.642" />
      <path data-part="climb" data-fill="ink" d="M3.347 10.76A8.98 8.98 0 0 1 6.05 6.434" />
      <path data-part="cruise" data-fill="ink" d="M9.45 4.55A8.98 8.98 0 0 1 14.55 4.55" />
      <path data-part="rapid" data-fill="ink" d="M17.95 6.434A8.98 8.98 0 0 1 20.653 10.76" />
      <path data-part="limit" data-fill="ink" d="M20.857 14.642A8.98 8.98 0 0 1 18.621 19.227" />
      <path data-part="pointer" d="M13.881 11.279L15.946 9.214" />
    </AnimatedIcon>
  );
}
