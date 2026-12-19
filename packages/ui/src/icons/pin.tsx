import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pin. */
export function PinIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin">
      <g data-part="tack">
        <path
          stroke="none"
          data-fill="always"
          d="M9.62 16.06L4.08 20.87C3.51 21.37 2.63 20.49 3.13 19.92L7.94 14.38Z"
        />
        <path
          data-fill="solid"
          d="M18.86 8.14C20.47 9.75 20.72 10.86 19.68 11.9C18.45 13.13 16.96 11.38 15.7 12.64C14.64 13.7 14.49 14.33 14.84 15.56C15.2 16.79 15.06 18.14 14.58 18.63C13.55 19.66 12.47 19.18 9.77 16.47L7.53 14.23C4.82 11.53 4.34 10.45 5.37 9.42C5.86 8.94 7.21 8.8 8.44 9.16C9.67 9.51 10.3 9.36 11.36 8.3C12.62 7.04 10.87 5.55 12.1 4.32C13.14 3.28 14.25 3.53 15.86 5.14Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Pinned note. */
export function PinIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin-2">
      <g data-part="note">
        <path
          data-fill="solid"
          d="M8.43 6.92H15.57C19.42 6.92 20.71 8.21 20.71 12.06V13.47C20.71 15.38 20.34 16.27 18.99 17.62L17.59 19.02C16.18 20.43 15.25 20.82 13.26 20.82H8.43C4.58 20.82 3.29 19.53 3.29 15.68V12.06C3.29 8.21 4.58 6.92 8.43 6.92Z"
        />
        <path data-fill="cutout" d="M20.64 14.87H17.35C15.36 14.87 14.73 15.5 14.73 17.49V20.77" />
        <path data-fill="cutout" d="M7.34 16.16H10.87" />
      </g>
      <g data-part="pin">
        <path
          stroke="none"
          data-fill="paper"
          d="M13.78 2.93C18.73 4.08 19.02 4.52 18.58 6.42C18.24 7.92 17.44 8.95 16.02 9.62C15.2 10 14.96 10.44 14.76 11.3C14.37 12.97 13.09 13.67 11.39 13.28C9.7 12.89 8.86 11.7 9.24 10.02C9.44 9.17 9.41 8.67 8.85 7.96C7.86 6.74 7.6 5.47 7.94 3.97C8.38 2.07 8.84 1.79 13.78 2.93Z"
        />
        <path d="M12.74 7.45L12 10.66" />
        <path
          data-fill="solid"
          d="M13.78 2.93C15.43 3.31 15.9 4.07 15.52 5.72C15.14 7.37 14.39 7.84 12.74 7.45C11.09 7.07 10.62 6.32 11 4.67C11.38 3.02 12.13 2.55 13.78 2.93Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Thumbtack. */
export function PinIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin-3">
      <g data-part="left">
        <path d="M2.48 17.52H4.63C5.97 17.52 7.02 17.64 8.19 18.00" />
      </g>
      <g data-part="right">
        <path d="M21.52 17.52H19.37C18.03 17.52 16.98 17.64 15.81 18.00" />
      </g>
      <g data-part="tack">
        <path stroke="none" data-fill="always" d="M10.77 13.26H13.23L12.77 19.64C12.7 20.59 11.3 20.59 11.23 19.64Z" />
        <path
          data-fill="solid"
          d="M6.21 10.91C4.79 10.91 4.17 10.28 4.55 9.02C5.38 6.28 7.55 5.29 11.21 5.29H12.79C16.45 5.29 18.62 6.28 19.45 9.02C19.83 10.28 19.21 10.91 17.79 10.91H15.79C15.08 10.91 14.71 11.17 14.44 11.92C14.09 12.87 13.61 13.28 12.55 13.28H11.45C10.39 13.28 9.91 12.87 9.56 11.92C9.29 11.17 8.92 10.91 8.21 10.91Z"
        />
      </g>
    </AnimatedIcon>
  );
}
