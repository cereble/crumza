import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Camera off. */
export function CameraOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera-off">
      <g data-part="housing">
        <path
          data-fill="solid"
          d="M6.5 6.5C3.74 6.71 3 8.2 3 11.92V14.45C3 18.9 4.38 20.25 8.7 20.25H15.3Q17.96 20.25 18.87 18.87"
        />
        <path data-fill="cutout" d="M9.65 9.65A3.75 3.75 0 1 0 14.85 14.85" />
        <path data-fill="ink" d="M3.57 3.57L20.61 20.61" />
      </g>
      <path
        data-part="slide"
        data-fill="solid"
        d="M11.95 3.3H13.4C15.84 3.3 15.33 5.86 17.36 6.12C20.19 6.49 21 7.96 21 11.7V12.37C21 13.73 20.32 13.9 19.4 12.98L11.1 4.68C10.21 3.79 10.55 3.3 11.95 3.3Z"
      />
    </AnimatedIcon>
  );
}
