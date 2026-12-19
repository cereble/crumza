import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flask. */
export function FlaskIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flask">
      <g data-part="glass">
        <path
          data-fill="solid"
          d="M9 3.8V7.1C9 8.4 8.64 8.88 8 9.9L3.9 16.46C2.21 19.16 3.14 20.2 6.17 20.2H17.83C20.86 20.2 21.79 19.16 20.1 16.46L16 9.9C15.36 8.88 15 8.4 15 7.1V3.8Z"
        />
        <path d="M7.48 3.8H16.52" />
      </g>
      <path
        data-part="wave"
        data-fill="cutout"
        pathLength="100"
        d="M6.57 13.3C8.4 14.6 9.4 12.31 12 13.55S15.97 14.72 17.43 13.3"
      />
      <path data-part="bubble" data-fill="cutout" d="M10.1 17.3v.1" />
      <path data-part="pearl" data-fill="cutout" opacity="0" d="M12.55 10.25v.1" />
    </AnimatedIcon>
  );
}
