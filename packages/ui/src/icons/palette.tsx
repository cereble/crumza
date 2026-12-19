import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Palette. */
export function PaletteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette">
      <path
        data-part="board"
        data-fill="solid"
        d="M12.19 2.89C17.91 2.89 21.3 6.29 21.3 11.26C21.3 14.46 19.61 16.63 17 16.63C16.05 16.63 15.41 16.41 14.52 16.41C13.46 16.41 12.81 17.07 12.81 17.97C12.81 18.59 13.12 18.97 13.12 19.6C13.12 20.69 12.37 21.19 10.99 21.19C6.08 21.19 2.8 17.28 2.8 12.08C2.8 6.53 6.64 2.89 12.19 2.89Z"
      />
      <circle data-part="ochre" data-fill="hole" stroke="none" fill="currentColor" cx="6.88" cy="13.92" r="1.29" />
      <circle data-part="coral" data-fill="hole" stroke="none" fill="currentColor" cx="7.98" cy="8.71" r="1.29" />
      <circle data-part="violet" data-fill="hole" stroke="none" fill="currentColor" cx="12.9" cy="6.96" r="1.29" />
      <circle data-part="teal" data-fill="hole" stroke="none" fill="currentColor" cx="17.02" cy="10.65" r="1.29" />
    </AnimatedIcon>
  );
}

/** Colour mix. */
export function PaletteIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette-2">
      <path
        data-part="drop"
        data-fill="solid"
        d="M12 4.537C14.061 4.537 15.503 5.345 15.503 6.663C15.503 7.8 14.33 8.394 13.014 8.904C12.36 9.156 11.64 9.156 10.986 8.904C9.67 8.394 8.497 7.8 8.497 6.663C8.497 5.345 9.939 4.537 12 4.537Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M18.74 16.211C17.709 17.997 16.289 18.841 15.148 18.182C14.163 17.614 14.235 16.301 14.451 14.906C14.56 14.214 14.92 13.59 15.465 13.15C16.565 12.266 17.666 11.547 18.651 12.115C19.792 12.774 19.771 14.426 18.74 16.211Z"
      />
      <path
        data-part="left"
        data-fill="solid"
        d="M5.26 16.211C4.229 14.426 4.208 12.774 5.349 12.115C6.334 11.547 7.435 12.266 8.535 13.15C9.08 13.59 9.44 14.214 9.549 14.906C9.765 16.301 9.837 17.614 8.852 18.182C7.711 18.841 6.291 17.997 5.26 16.211Z"
      />
    </AnimatedIcon>
  );
}

/** Paint tray. */
export function PaletteIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="palette-3">
      <path
        data-part="brush"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        d="M4.02 12.16C4.01 11.87 4.2 11.78 4.49 11.81C5.82 11.96 6.23 10.34 7.87 10.34C8.98 10.34 9.64 11.01 9.64 11.91C9.64 13.08 8.56 13.68 7.08 13.68C5.42 13.68 4.03 13.03 4.02 12.16ZM11.14 11.46C11.14 11.11 11.32 10.97 11.7 11C14.06 11.16 17.03 11.32 19.21 11.55C19.97 11.63 19.97 12.37 19.21 12.45C17.03 12.68 14.06 12.84 11.7 13C11.32 13.03 11.14 12.89 11.14 12.54Z"
      />
      <g data-part="upper">
        <path
          data-fill="solid"
          d="M6.62 1.98H17.38C20.18 1.98 21.12 3 21.12 5.57V6.04C21.12 7.606 20.626 8.1 19.06 8.1H4.94C3.374 8.1 2.88 7.606 2.88 6.04V5.57C2.88 3 3.82 1.98 6.62 1.98Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="7.07" cy="5.04" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="5.04" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="16.93" cy="5.04" r="1.25" />
      </g>
      <g data-part="lower">
        <path
          data-fill="solid"
          d="M6.62 22.02H17.38C20.18 22.02 21.12 21 21.12 18.43V17.96C21.12 16.394 20.626 15.9 19.06 15.9H4.94C3.374 15.9 2.88 16.394 2.88 17.96V18.43C2.88 21 3.82 22.02 6.62 22.02Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="7.07" cy="18.96" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="18.96" r="1.25" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="16.93" cy="18.96" r="1.25" />
      </g>
    </AnimatedIcon>
  );
}
