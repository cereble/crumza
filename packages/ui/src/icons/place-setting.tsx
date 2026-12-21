import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Place setting. */
export function PlaceSettingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="place-setting">
      <g data-part="fork">
        <path
          stroke="none"
          data-fill="always"
          d="M.97 4.15C.97 3.02 2.67 3.02 2.67 4.15L2.71 7.75C2.72 8.42 2.84 8.71 3.34 8.71C3.84 8.71 3.96 8.42 3.97 7.75L4.01 4.15C4.01 3.02 5.71 3.02 5.71 4.15L5.67 7.75C5.65 9.16 5.22 9.97 4.48 10.23C4.25 10.31 4.19 10.45 4.19 10.83C4.19 14.17 4.43 16.88 4.43 19.44C4.43 20.9 2.25 20.9 2.25 19.44C2.25 16.88 2.49 14.17 2.49 10.83C2.49 10.45 2.43 10.31 2.2 10.23C1.46 9.97 1.03 9.16 1.01 7.75Z"
        />
      </g>
      <g data-part="plate">
        <path
          data-fill="solid"
          d="M12.37 7.78C15.03 7.78 16.59 9.34 16.59 12C16.59 14.66 15.03 16.22 12.37 16.22C9.71 16.22 8.15 14.66 8.15 12C8.15 9.34 9.71 7.78 12.37 7.78Z"
        />
        <path
          stroke="none"
          data-fill="hole"
          d="M9.88 11.79C9.94 10.48 10.88 9.55 12.18 9.47C13.07 9.42 13.2 10.69 12.31 10.82C11.59 10.92 11.32 11.21 11.22 11.92C11.1 12.76 9.84 12.66 9.88 11.79Z"
        />
      </g>
      <g data-part="knife">
        <path
          stroke="none"
          data-fill="always"
          d="M22.68 4.35C22.68 3.07 22.01 2.93 21.23 3.83C20.03 5.24 19.59 7.9 19.59 11.17C19.59 12.4 19.86 12.81 20.48 12.86C20.79 12.89 20.92 13.03 20.92 13.35C20.92 16.52 20.61 17.57 20.61 19.44C20.61 20.9 22.79 20.9 22.79 19.44C22.79 17.57 22.68 15.98 22.68 12.56Z"
        />
      </g>
    </AnimatedIcon>
  );
}
