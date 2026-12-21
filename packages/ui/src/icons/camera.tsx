import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Camera. */
export function CameraIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera">
      <g data-part="print" opacity="0">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M5.48 8.34C5.48 5.51 6.25 4.53 9.31 4.53H14.69C17.75 4.53 18.52 5.51 18.52 8.34V16.46C18.52 19.29 17.75 20.27 14.69 20.27H9.31C6.25 20.27 5.48 19.29 5.48 16.46Z"
        />
        <path d="M5.72 16.6H18.28" />
        <g data-part="hills">
          <path d="M5.77 14.23C7.08 13.12 7.53 11.4 9.96 13.09L11.78 11.38C14.21 8.99 15.12 11.93 18.29 13.49" />
        </g>
        <g data-part="sun">
          <path data-fill="ink" d="M9.61 8.56h.04" />
        </g>
      </g>
      <g data-part="body">
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M10.63 3.44H13.37C16.14 3.44 15.12 5.95 17.62 6.17C20.64 6.44 21.67 7.97 21.67 11.76V14.69C21.67 19.18 20.11 20.53 15.69 20.53H8.31C3.89 20.53 2.33 19.18 2.33 14.69V11.76C2.33 7.97 3.36 6.44 6.38 6.17C8.88 5.95 7.86 3.44 10.63 3.44Z"
        />
        <g data-part="lens">
          <circle data-fill="hole" cx="12" cy="13" r="3.78" />
        </g>
        <g data-part="indicator">
          <path data-fill="cutout" d="M17.69 9.64h.62" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
