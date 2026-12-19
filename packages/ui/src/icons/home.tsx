import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Home. */
export function HomeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home">
      <g data-part="house">
        <g data-part="chimney">
          <path data-fill="solid" d="M16.1 7.6V4.64C16.1 3.25 16.5 2.85 17.89 2.85S19.68 3.25 19.68 4.64V11" />
        </g>
        <path
          data-fill="surface"
          d="M2.79 12.16C2.79 9.49 3.14 8.76 5.15 7.1L8.18 4.59C9.63 3.39 10.49 3.01 11.62 3.01C12.75 3.01 13.58 3.41 15.15 4.59L18.73 7.28C20.83 8.86 21.21 9.6 21.21 12.22V15.88C21.21 19.72 20.02 20.96 16.21 20.96C15.23 20.96 14.86 20.59 14.86 19.61V17.04C14.86 14.92 14.12 14.18 12 14.18S9.14 14.92 9.14 17.04V19.61C9.14 20.59 8.77 20.96 7.79 20.96C3.98 20.96 2.79 19.72 2.79 15.88Z"
        />
      </g>
      <g data-part="welcome" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M18.4 5.93C18.08 5.93 15.03 3.95 15.03 1.96C15.03 .15 17.32-.54 18.4 1.27C19.48-.54 21.77 .15 21.77 1.96C21.77 3.95 18.72 5.93 18.4 5.93Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Window house. */
export function HomeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home-2">
      <g data-part="house">
        <path
          data-fill="solid"
          d="M4.42 11.84V16.29C4.42 19.39 5.75 20.73 8.84 20.73H15.16C18.25 20.73 19.58 19.39 19.58 16.29V11.84"
        />
        <g data-part="roof">
          <path
            data-fill="solid"
            d="M4.42 14.43V9.53L9.48 5.28C10.56 4.37 11.17 4.02 12 4.02C12.83 4.02 13.44 4.37 14.52 5.28L19.58 9.53V14.43M4.42 9.53L2.31 11.3M19.58 9.53L21.69 11.3"
          />
        </g>
        <g data-part="lower-left">
          <path data-fill="cutout" d="M8.86 15.36h1.28v1.28h-1.28Z" />
        </g>
        <g data-part="upper-left">
          <path data-fill="cutout" d="M8.86 10.32h1.28v1.28h-1.28Z" />
        </g>
        <g data-part="upper-right">
          <path data-fill="cutout" d="M13.86 10.32h1.28v1.28h-1.28Z" />
        </g>
        <g data-part="lower-right">
          <path data-fill="cutout" d="M13.86 15.36h1.28v1.28h-1.28Z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Round window. */
export function HomeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home-3">
      <path
        data-part="house"
        data-fill="solid"
        d="M2.96 12.05C2.96 9.77 3.54 8.9 5.58 7.26L8.43 4.98C9.94 3.77 10.76 3.28 12 3.28C13.24 3.28 14.06 3.77 15.57 4.98L18.42 7.26C20.46 8.9 21.04 9.77 21.04 12.05V15.03C21.04 19.18 19.42 20.55 15.27 20.55H8.73C4.58 20.55 2.96 19.18 2.96 15.03Z"
      />
      <g data-part="pendulum">
        <circle data-fill="hole" cx="12" cy="13.9" r="2.66" />
        <path data-part="arm" data-fill="cutout" opacity="0" d="M12 7.69V11.24" />
      </g>
    </AnimatedIcon>
  );
}
