import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tornado. */
export function TornadoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tornado">
      <path
        data-part="rim"
        data-fill="solid"
        d="M3.47 4.78C3.47 3.22 6.22 2.58 12 2.58C17.78 2.58 20.53 3.22 20.53 4.78C20.53 6.34 17.78 6.98 12 6.98C6.22 6.98 3.47 6.34 3.47 4.78Z"
      />
      <path data-part="wind" data-fill="ink" d="M5.29 10.82C8.1 11.78 15.95 11.78 18.43 10.31" />
      <path data-part="twist" data-fill="ink" d="M8.14 15.78C10.42 16.28 15.17 15.91 16.91 14.98" />
      <path data-part="foot" data-fill="ink" d="M8.76 20.87C9.71 20.21 11.11 19.98 13.06 19.98" />
      <path data-part="dust-left" opacity="0" d="M4.15 17.94C3.45 19.73 4.7 21.01 6.48 21" />
      <path data-part="dust-right" opacity="0" d="M17.52 21C19.3 21.01 20.55 19.73 19.85 17.94" />
    </AnimatedIcon>
  );
}
