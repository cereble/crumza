import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Studio mic. */
export function StudioMicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="studio-mic">
      <path data-fill="ink" d="M7.46 21.41C9.65 20.31 14.35 20.31 16.54 21.41" />
      <g data-part="pivot">
        <path data-fill="ink" d="M12 15.34V20.34" />
        <g data-part="head">
          <path
            data-fill="solid"
            d="M12 1.95C15.86 1.95 17.11 3.53 17.11 7.15V9.85C17.11 13.47 15.86 15.05 12 15.05S6.89 13.47 6.89 9.85V7.15C6.89 3.53 8.14 1.95 12 1.95Z"
          />
          <g data-part="grille">
            <path
              data-fill="cutout"
              d="M10.22 6.39C11.36 6.24 12.64 6.24 13.78 6.39M10.35 10.61C11.41 10.76 12.59 10.76 13.65 10.61"
            />
          </g>
        </g>
      </g>
      <g data-part="west" opacity="0">
        <path d="M1.65 5.6Q3.35 8.5 1.65 11.4" />
      </g>
      <g data-part="east" opacity="0">
        <path d="M22.35 5.6Q20.65 8.5 22.35 11.4" />
      </g>
    </AnimatedIcon>
  );
}
