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
