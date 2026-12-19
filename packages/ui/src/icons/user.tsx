import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User. */
export function UserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user">
      <path
        data-part="portrait"
        data-fill="solid"
        d="M12 2.95C14.55 2.95 15.98 4.49 15.98 6.93C15.98 9.46 14.53 11.09 12 11.09C9.47 11.09 8.02 9.46 8.02 6.93C8.02 4.49 9.45 2.95 12 2.95Z"
      />
      <path
        data-part="bust"
        data-fill="solid"
        d="M12 14.83C16.68 14.83 19.46 16.45 19.46 19.05C19.46 20.56 18.71 21.02 16.29 21.02H7.71C5.29 21.02 4.54 20.56 4.54 19.05C4.54 16.45 7.32 14.83 12 14.83Z"
      />
      <path
        data-part="palm"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M17.51 9.36L16.61 5.67C16.41 4.79 17.65 4.52 17.85 5.36L18.55 7.91Q18.61 8.13 18.77 8.09Q18.92 8.05 18.9 7.84L18.54 4.61C18.44 3.63 19.79 3.5 19.87 4.49L20.06 7.64Q20.07 7.9 20.24 7.89Q20.41 7.88 20.43 7.66L20.73 5.09C20.85 4.27 22.09 4.42 21.97 5.29L21.5 8.2Q21.45 8.44 21.61 8.47Q21.75 8.5 21.84 8.28L22.23 6.92C22.52 6.18 23.57 6.54 23.29 7.34L22.3 10.88C21.83 12.38 21.04 13.16 19.62 13.16C18.41 13.16 17.81 12.59 17.05 11.67L15.37 9.47C14.75 8.55 15.81 7.89 16.49 8.5L17.3 9.46Q17.59 9.76 17.51 9.36Z"
      />
    </AnimatedIcon>
  );
}

/** Profile circle. */
export function UserIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-2">
      <path data-part="rim" data-fill="solid" d="M12 2.36A9.64 9.64 0 1 0 12 21.64A9.64 9.64 0 1 0 12 2.36Z" />
      <g data-part="collar">
        <path data-fill="cutout" d="M6.16 19.64C6.71 16.66 8.69 15.24 12 15.24S17.29 16.66 17.84 19.64" />
        <path
          data-fill="cutout"
          strokeLinecap="butt"
          stroke="none"
          d="M6.33 18.99L5.94 20.99M17.67 18.99L18.06 20.99"
        />
      </g>
      <path
        data-part="face"
        data-fill="hole"
        d="M12 6.44C13.73 6.44 14.66 7.44 14.66 9.1C14.66 10.83 13.7 11.91 12 11.91C10.3 11.91 9.34 10.83 9.34 9.1C9.34 7.44 10.27 6.44 12 6.44Z"
      />
      <path data-part="near" data-fill="cutout" opacity="0" d="M8.55 8.75V10.29" />
      <path data-part="far" data-fill="cutout" opacity="0" d="M15.45 8.75V10.29" />
      <path data-part="grin" data-fill="cutout" opacity="0" d="M7.94 14.19C9.36 17.33 14.64 17.33 16.06 14.19" />
    </AnimatedIcon>
  );
}

/** User plus. */
export function UserIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-3">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M8.95 3.37C11.15 3.37 12.51 4.81 12.51 6.95S11.13 10.71 8.95 10.71S5.39 9.09 5.39 6.95S6.75 3.37 8.95 3.37Z"
        />
      </g>
      <g data-part="shoulders">
        <path
          data-fill="solid"
          d="M8.95 14.18C13.07 14.18 15.47 16.17 15.47 18.81C15.47 20.41 14.65 20.94 12.57 20.94H5.33C3.25 20.94 2.43 20.41 2.43 18.81C2.43 16.17 4.83 14.18 8.95 14.18Z"
        />
      </g>
      <g data-part="invite">
        <g data-part="bar">
          <path data-fill="ink" d="M16.24 10H21.26" />
        </g>
        <g data-part="stem">
          <path data-fill="ink" d="M18.75 7.23V12.77" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
