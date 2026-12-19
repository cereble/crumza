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

/** Cloud download. */
export function DownloadIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="download-2">
      <g data-part="cloud">
        <path
          data-fill="solid"
          stroke="none"
          d="M6.91 12.93C4.31 12.93 2.81 11.89 2.81 9.67C2.81 7.66 4.19 6.01 6.55 5.83C7.34 4.38 8.94 3.73 11.04 3.73C13.71 3.73 15.68 5 16.29 7.18C19.35 6.75 21.19 8.21 21.19 10.17C21.19 12.1 19.54 12.93 17.09 12.93V13.78C15.72 13.78 15.39 13.22 15.39 11.65C15.39 9.54 14.27 8.31 12 8.31C9.73 8.31 8.61 9.54 8.61 11.65C8.61 13.22 8.28 13.78 6.91 13.78Z"
        />
        <path d="M6.91 12.93C4.31 12.93 2.81 11.89 2.81 9.67C2.81 7.66 4.19 6.01 6.55 5.83C7.34 4.38 8.94 3.73 11.04 3.73C13.71 3.73 15.68 5 16.29 7.18C19.35 6.75 21.19 8.21 21.19 10.17C21.19 12.1 19.54 12.93 17.09 12.93" />
      </g>
      <g data-part="drop">
        <path data-fill="ink" d="M8.74 16.94L10.95 19.15Q12 20.2 13.05 19.15L15.26 16.94" />
        <path data-part="shaft" data-fill="ink" d="M12 11.84V19.53" />
      </g>
      <path data-part="tick" data-fill="ink" opacity="0" d="M12.96 19.24L15.26 16.94" />
    </AnimatedIcon>
  );
}

/** Save to device. */
export function DownloadIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="download-3">
      <path data-part="shaft" data-fill="ink" d="M12 14.55V3.7" />
      <path data-part="left" data-fill="ink" d="M7.1 10.12c1.23 1.19 2.7 2.81 3.93 3.83c.38 .314 .61 .49 .97 .6" />
      <path
        data-part="right"
        data-fill="ink"
        d="M16.9 10.12c-1.23 1.19 -2.7 2.81 -3.93 3.83c-.38 .314 -.61 .49 -.97 .6"
      />
      <path data-part="bar-left" data-fill="ink" d="M12 20.25C9.85 20.25 6.86 20.17 4.72 19.99" />
      <path data-part="bar-right" data-fill="ink" d="M12 20.25C14.15 20.25 17.14 20.17 19.28 19.99" />
    </AnimatedIcon>
  );
}
