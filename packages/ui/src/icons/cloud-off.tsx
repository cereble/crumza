import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud off. */
export function CloudOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-off">
      <g data-part="cloud">
        <path
          data-fill="solid"
          d="M9.59 4.76C10.34 4.33 11.3 4.12 12.4 4.12C15.6 4.12 17.48 5.5 18.07 8.07C18.21 8.69 18.41 9.08 19.03 9.37C20.65 10.14 21.45 11.51 21.45 13.7Q21.45 15.12 20.78 15.95"
        />
        <path data-fill="solid" stroke="none" d="M8.99 5.36 20.18 16.55 20.94 14.9 10.23 4.57Z" />
      </g>
      <g data-part="base">
        <path data-fill="solid" d="M4.84 9.67C3.26 10.34 2.55 11.89 2.55 14.2C2.55 17.5 4.38 19.35 7.82 19.35H14.52" />
        <path data-fill="solid" stroke="none" d="M5.44 9.07 15.12 18.75 12.8 19.35 4.21 10.6Z" />
      </g>
      <path data-part="strike" data-fill="ink" d="M4.36 4.36 19.64 19.64" />
    </AnimatedIcon>
  );
}
