import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Upload. */
export function UploadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload">
      <path
        data-part="tray"
        data-fill="ink"
        d="M3.36 14.54C3.36 19.26 4.71 20.63 9.21 20.63H14.79C19.29 20.63 20.64 19.26 20.64 14.54"
      />
      <g data-part="arrow">
        <path
          data-fill="ink"
          d="M7.31 7.87C8.21 6.9 9.26 5.89 10.31 4.95C11.62 3.78 12.38 3.78 13.69 4.95C14.74 5.89 15.79 6.9 16.69 7.87"
        />
        <path data-part="shaft" data-fill="ink" d="M12 4.21V13.92" />
      </g>
      <path
        data-part="file"
        data-fill="solid"
        opacity="0"
        d="M9.18 11.84C9.18 10.18 9.66 9.72 11.33 9.72H11.72C12.16 9.72 12.45 9.83 12.77 10.15L14.38 11.76C14.69 12.07 14.82 12.35 14.82 12.83V14.1C14.82 15.79 14.33 16.25 12.68 16.25H11.32C9.67 16.25 9.18 15.79 9.18 14.1Z"
      />
    </AnimatedIcon>
  );
}
