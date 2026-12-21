import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Log out. */
export function LogoutIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="logout">
      <g data-part="jamb" opacity="0">
        <path d="M10.46 5.22H12.14C13.91 5.22 14.26 5.65 14.26 7.56M10.46 18.78H12.14C13.91 18.78 14.26 18.35 14.26 16.44" />
      </g>
      <g data-part="door">
        <path
          data-fill="solid"
          d="M2.8 8.2C2.8 5.3 3.14 4.85 5.81 4L7.15 3.58C9.16 2.95 9.85 3.36 9.85 5.92V18.08C9.85 20.64 9.16 21.05 7.15 20.42L5.81 20C3.14 19.15 2.8 18.7 2.8 15.8Z"
        />
        <g data-part="handle">
          <path data-fill="cutout" d="M6.95 11.89L5.7 12.11" />
        </g>
      </g>
      <g data-part="arrow">
        <g data-part="shaft">
          <path data-fill="ink" d="M13.3 12H20.42" />
        </g>
        <path
          data-fill="solid"
          stroke="none"
          d="M17.145 8.345L17.48 9.685C17.68 10.485 17.43 10.775 16.7 10.775V13.225C17.43 13.225 17.68 13.515 17.48 14.315L17.145 15.655L21.32 12Z"
        />
        <path d="M17.97 8.14L20.51 10.85C21.45 11.85 21.45 12.15 20.51 13.15L17.97 15.86" />
      </g>
    </AnimatedIcon>
  );
}
