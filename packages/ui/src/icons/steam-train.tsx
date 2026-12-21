import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Steam train. */
export function SteamTrainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="steam-train">
      <g data-part="steam">
        <path d="M16.35 2.3C15.79 1.7 15.06 1.6 14.09 2C13.12 2.4 12.35 2.29 11.76 1.67" />
      </g>
      <g data-part="loco">
        <g data-part="cab">
          <path
            data-fill="solid"
            d="M3.53 11.5V8.35C3.53 6.57 4.21 5.89 6.05 5.89H8.93C10.77 5.89 11.45 6.57 11.45 8.35V9.62H16.93C19.31 9.62 20.47 10.43 20.47 12.02C20.47 13.03 20 13.47 18.96 13.47H5.58C4.13 13.47 3.53 12.9 3.53 11.5Z"
          />
          <path data-fill="cutout" d="M7.12 9.58H7.86" />
          <path
            stroke="none"
            fill="currentColor"
            data-fill="always"
            d="M15.36 9.7L14.91 7.08C14.47 7.03 14.19 6.74 14.19 6.26C14.19 5.71 14.52 5.42 15.06 5.42H17.72C18.26 5.42 18.59 5.71 18.59 6.26C18.59 6.74 18.31 7.03 17.87 7.08L17.42 9.7Z"
          />
        </g>
        <circle data-fill="solid" cx="7.24" cy="19.42" r="2.18" />
        <circle data-fill="solid" cx="16.76" cy="19.42" r="2.18" />
        <g data-part="rod">
          <path d="M9.42 19.42H14.58" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
