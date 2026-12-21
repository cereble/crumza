import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud upload. */
export function CloudUploadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-upload">
      <g data-part="cloud">
        <path
          data-fill="solid"
          stroke="none"
          d="M6.16 11.96C4.05 11.96 2.81 11.25 2.81 9.4C2.81 7.61 4.06 6.64 6.37 6.64C7.21 4.65 8.54 3.73 11.07 3.73C13.94 3.73 15.65 5.17 16.08 7.23C19.26 6.61 21.19 7.78 21.19 9.58C21.19 11.42 19.87 11.96 17.84 11.96V12.81C16.89 12.81 16.71 11.98 15.15 10.18C13.89 8.97 13.2 8.42 12 8.42C10.8 8.42 10.11 8.97 8.85 10.18C7.29 11.98 7.11 12.81 6.16 12.81Z"
        />
        <path d="M6.16 11.96C4.05 11.96 2.81 11.25 2.81 9.4C2.81 7.61 4.06 6.64 6.37 6.64C7.21 4.65 8.54 3.73 11.07 3.73C13.94 3.73 15.65 5.17 16.08 7.23C19.26 6.61 21.19 7.78 21.19 9.58C21.19 11.42 19.87 11.96 17.84 11.96" />
      </g>
      <path
        data-part="tip"
        data-fill="ink"
        d="M8.54 15.85C9.38 14.94 10.26 14.01 11.01 13.34Q12 12.46 12.99 13.34C13.74 14.01 14.62 14.94 15.46 15.85"
      />
      <path data-part="shaft" data-fill="ink" d="M12 13.04V20.57" />
      <path
        data-part="next"
        data-fill="ink"
        opacity="0"
        d="M8.54 15.85C9.38 14.94 10.26 14.01 11.01 13.34Q12 12.46 12.99 13.34C13.74 14.01 14.62 14.94 15.46 15.85"
      />
    </AnimatedIcon>
  );
}
