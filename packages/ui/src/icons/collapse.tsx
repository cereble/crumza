import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Collapse. */
export function CollapseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="collapse">
      <g data-part="northwest">
        <path data-fill="ink" d="M3.12 7.97H5.32C7.284 7.97 7.97 7.284 7.97 5.32V3.12" />
        <path
          data-fill="solid"
          stroke="none"
          d="M3.12 7.97H5.32C7.284 7.97 7.97 7.284 7.97 5.32V3.12L6.745 3.12C6.745 5.121 5.121 6.745 3.12 6.745Z"
        />
      </g>
      <g data-part="northeast">
        <path data-fill="ink" d="M20.88 7.97H18.68C16.716 7.97 16.03 7.284 16.03 5.32V3.12" />
        <path
          data-fill="solid"
          stroke="none"
          d="M20.88 7.97H18.68C16.716 7.97 16.03 7.284 16.03 5.32V3.12L17.255 3.12C17.255 5.121 18.879 6.745 20.88 6.745Z"
        />
      </g>
      <g data-part="southeast">
        <path data-fill="ink" d="M20.88 16.03H18.68C16.716 16.03 16.03 16.716 16.03 18.68V20.88" />
        <path
          data-fill="solid"
          stroke="none"
          d="M20.88 16.03H18.68C16.716 16.03 16.03 16.716 16.03 18.68V20.88L17.255 20.88C17.255 18.879 18.879 17.255 20.88 17.255Z"
        />
      </g>
      <g data-part="southwest">
        <path data-fill="ink" d="M3.12 16.03H5.32C7.284 16.03 7.97 16.716 7.97 18.68V20.88" />
        <path
          data-fill="solid"
          stroke="none"
          d="M3.12 16.03H5.32C7.284 16.03 7.97 16.716 7.97 18.68V20.88L6.745 20.88C6.745 18.879 5.121 17.255 3.12 17.255Z"
        />
      </g>
    </AnimatedIcon>
  );
}
