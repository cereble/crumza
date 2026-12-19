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

/** Power. */
export function LogoutIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="logout-2">
      <g data-part="rails" opacity="0">
        <path data-fill="ink" d="M11 4.18H13M11 20.98H13" />
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M7.182 5.6991A8.4 8.4 0 0 0 5.1191 17.398A8.4 8.4 0 0 0 16.818 19.4609" />
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M16.818 5.6991A8.4 8.4 0 0 1 18.8809 17.398A8.4 8.4 0 0 1 7.182 19.4609" />
      </g>
      <g data-part="switch">
        <g data-part="pin">
          <path data-fill="ink" d="M12 3.1V11.7" />
        </g>
        <g data-part="knob">
          <path data-fill="ink" d="M12 3.1v.01" />
        </g>
        <g data-part="foot">
          <path data-fill="ink" d="M12 11.7v-.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Exit circle. */
export function LogoutIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="logout-3">
      <g data-part="upper">
        <path data-fill="ink" d="M15.622 4.9698A8.48 8.48 0 0 0 3.8498 7.258A8.48 8.48 0 0 0 6.138 19.0302" />
      </g>
      <g data-part="lower">
        <path data-fill="ink" d="M15.622 19.0302A8.48 8.48 0 0 1 3.8498 16.742A8.48 8.48 0 0 1 6.138 4.9698" />
      </g>
      <g data-part="arrow">
        <g data-part="shaft">
          <path data-fill="ink" d="M10.26 12H19.7" />
        </g>
        <path
          data-fill="solid"
          stroke="none"
          d="M16.07 8.08V9.66C16.07 10.5 15.78 10.78 14.94 10.78V13.22C15.78 13.22 16.07 13.5 16.07 14.34V15.92L20.6 12Z"
        />
        <path d="M16.92 8.08L19.92 10.88C20.83 11.73 20.83 12.27 19.92 13.12L16.92 15.92" />
      </g>
    </AnimatedIcon>
  );
}
