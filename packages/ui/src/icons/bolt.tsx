import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bolt. */
export function BoltIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt">
      <g data-part="strike">
        <path
          data-fill="solid"
          d="M13.07 2.94C14.24 1.66 15.6 2.26 15.29 3.95L14.81 6.57C14.58 7.83 14.99 8.32 16.26 8.32H18.48C20.85 8.32 21.37 9.57 19.78 11.31L10.93 21.06C9.76 22.34 8.4 21.74 8.71 20.05L9.19 17.43C9.42 16.17 9.01 15.68 7.74 15.68H5.52C3.15 15.68 2.63 14.43 4.22 12.69Z"
        />
        <g data-part="current" opacity="0">
          <path
            data-fill="cutout"
            d="M12.08 8.9L9.92 11.24C9.46 11.75 9.59 12 10.28 12H13.72C14.41 12 14.54 12.25 14.08 12.76L11.92 15.1"
          />
        </g>
      </g>
      <g data-part="lift" opacity="0">
        <path d="M4.29 9.72C5.5 7.99 7.76 5.73 9.51 4.55" />
      </g>
      <g data-part="wake" opacity="0">
        <path d="M19.71 14.28C18.5 16.01 16.24 18.27 14.49 19.45" />
      </g>
    </AnimatedIcon>
  );
}

/** Lightning circle. */
export function BoltIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt-2">
      <g data-part="cell">
        <circle data-fill="solid" cx="12" cy="12" r="9.52" />
        <g data-part="bolt">
          <path
            data-fill="hole"
            d="M13.05 6.56C13.75 5.84 14.45 6.21 14.21 7.19L13.76 9.03C13.56 9.85 13.98 10.35 14.82 10.35H15.59C16.94 10.35 17.26 11.04 16.32 12L10.95 17.44C10.25 18.16 9.55 17.79 9.79 16.81L10.24 14.97C10.44 14.15 10.02 13.65 9.18 13.65H8.41C7.06 13.65 6.74 12.96 7.68 12Z"
          />
        </g>
      </g>
      <g data-part="first" opacity="0">
        <path d="M13.956 1.938A10.25 10.25 0 0 1 21.692 15.337" />
        <g data-part="second" opacity="0">
          <path d="M19.736 18.725A10.25 10.25 0 0 1 4.264 18.725" />
        </g>
        <g data-part="third" opacity="0">
          <path d="M2.308 15.337A10.25 10.25 0 0 1 10.044 1.938" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Double bolt. */
export function BoltIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bolt-3">
      <g data-part="leader">
        <path
          data-fill="solid"
          d="M9.28 2.47C9.92 1.72 10.58 1.97 10.26 2.92L8.97 6.84C8.72 7.6 9.3 8.35 10.11 8.35H10.46C11.66 8.35 11.94 9.02 11.15 9.95L4.56 17.65C3.92 18.4 3.26 18.15 3.58 17.2L4.87 13.28C5.12 12.52 4.54 11.77 3.73 11.77H3.38C2.18 11.77 1.9 11.1 2.69 10.17L9.28 2.47Z"
        />
      </g>
      <g data-part="echo">
        <path
          data-fill="solid"
          d="M19.44 6.35C20.08 5.6 20.74 5.85 20.42 6.8L19.13 10.72C18.88 11.48 19.46 12.23 20.27 12.23H20.62C21.82 12.23 22.1 12.9 21.31 13.83L14.72 21.53C14.08 22.28 13.42 22.03 13.74 21.08L15.03 17.16C15.28 16.4 14.7 15.65 13.89 15.65H13.54C12.34 15.65 12.06 14.98 12.85 14.05L19.44 6.35Z"
        />
      </g>
    </AnimatedIcon>
  );
}
