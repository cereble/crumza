import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Link. */
export function LinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link">
      <path
        data-part="lower"
        data-fill="ink"
        d="M6.824 10.063L5.014 11.873C2.652 14.234 3.281 16.448 5.417 18.583C7.552 20.719 9.766 21.348 12.127 18.986L13.937 17.176"
      />
      <path
        data-part="upper"
        data-fill="ink"
        d="M17.176 13.937L18.986 12.127C21.348 9.766 20.719 7.552 18.583 5.417C16.448 3.281 14.234 2.652 11.873 5.014L10.063 6.824"
      />
      <g data-part="pin">
        <path data-fill="ink" d="M9.35 14.65L14.65 9.35" />
        <path data-part="tick" data-fill="ink" opacity="0" d="M9.35 14.65L6.61 11.91" />
      </g>
    </AnimatedIcon>
  );
}

/** Chain. */
export function LinkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link-2">
      <g data-part="coupling">
        <path
          data-part="left"
          data-fill="ink"
          d="M6.69 7.36C4.17 7.47 2.81 8.91 2.81 12C2.81 15.16 4.32 16.62 7.56 16.62H9.31C12.21 16.62 14.01 15.14 14.01 12.18V11.47"
        />
        <path
          data-part="right"
          data-fill="ink"
          d="M17.31 16.64C19.83 16.53 21.19 15.09 21.19 12C21.19 8.84 19.68 7.38 16.44 7.38H14.69C11.79 7.38 9.99 8.86 9.99 11.82V12.53"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Horizontal link. */
export function LinkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link-3">
      <path
        data-part="left"
        data-fill="ink"
        d="M9.34 17.2H8.2C4.65 17.2 2.92 15.63 2.92 12C2.92 8.37 4.65 6.8 8.2 6.8H9.34"
      />
      <path
        data-part="right"
        data-fill="ink"
        d="M14.66 6.8H15.8C19.35 6.8 21.08 8.37 21.08 12C21.08 15.63 19.35 17.2 15.8 17.2H14.66"
      />
      <g data-part="crest">
        <path data-part="pin" data-fill="ink" d="M8.3 12H15.7" />
      </g>
    </AnimatedIcon>
  );
}
