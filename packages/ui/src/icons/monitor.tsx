import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Monitor. */
export function MonitorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="monitor">
      <path data-fill="ink" d="M12 17.38V20.76M7.78 20.76H16.22" />
      <path
        data-fill="always"
        stroke="none"
        d="M9.68 19.91C10.84 19.91 11.15 19.52 11.15 18.5H12.85C12.85 19.52 13.16 19.91 14.32 19.91L12 20.92Z"
      />
      <path
        data-fill="solid"
        stroke="none"
        d="M9.3 19.535C10.46 19.535 10.775 19.255 10.775 18.265H13.225C13.225 19.255 13.54 19.535 14.7 19.535L12 20.91Z"
      />
      <g data-part="neck">
        <path data-fill="ink" d="M12 16.33V19.04" />
        <path
          data-fill="always"
          stroke="none"
          d="M9.91 16.81C10.92 17.03 11.15 17.32 11.15 18.24H12.85C12.85 17.32 13.08 17.03 14.09 16.81L12 16.05Z"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M9.35 16.81C10.53 17.04 10.775 17.41 10.775 18.25H13.225C13.225 17.41 13.47 17.04 14.65 16.81L12 16.05Z"
        />
        <g data-part="display">
          <path
            data-fill="solid"
            d="M6.82 3.68H17.18C20.126 3.68 21.26 4.814 21.26 7.76V12.25C21.26 15.196 20.126 16.33 17.18 16.33H6.82C3.874 16.33 2.74 15.196 2.74 12.25V7.76C2.74 4.814 3.874 3.68 6.82 3.68Z"
          />
          <g data-part="cursor">
            <path data-fill="cutout" d="M10.36 12.47H13.64" />
          </g>
          <g data-part="prompt" opacity="0">
            <path
              data-fill="cutout"
              d="M7.34 7.94C8.15 8.47 8.97 8.98 9.77 9.59Q10.44 10.1 9.77 10.61C8.97 11.22 8.15 11.73 7.34 12.26"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
