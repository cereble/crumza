import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Person. */
export function PersonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="person">
      <g data-part="figure">
        <circle data-part="head" data-fill="solid" cx="12" cy="4.84" r="2.59" />
        <path
          data-fill="solid"
          d="M12 10.32C13.98 10.32 14.87 11.17 14.82 13.05C14.78 15.15 14.79 18.17 14.91 20.1C14.96 21.6 13.58 21.91 12 21.14C10.42 21.91 9.04 21.6 9.09 20.1C9.21 18.17 9.22 15.15 9.18 13.05C9.13 11.17 10.02 10.32 12 10.32Z"
        />
        <path data-fill="cutout" d="M12 17.72V21.29" />
        <path
          stroke="none"
          data-fill="hole"
          d="M11.15 20.74h1.7C12.85 21.93 13.26 22.26 13.99 22.53H10.01C10.74 22.26 11.15 21.93 11.15 20.74Z"
        />
        <path data-part="left-arm" data-fill="ink" d="M6.65 10.12C5.05 11.31 4.79 14.03 5.11 16.51" />
        <g data-part="right-arm">
          <path data-fill="ink" d="M17.35 10.12C18.09 10.67 18.55 11.56 18.79 12.59" />
          <path data-part="forearm" data-fill="ink" d="M18.79 12.59C19.07 13.79 19.06 15.18 18.89 16.51" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
