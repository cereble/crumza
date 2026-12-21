import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thumbtack. */
export function ThumbtackIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbtack">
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
