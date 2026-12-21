import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Filter. */
export function FilterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter">
      <g data-part="left" opacity="0">
        <path data-fill="ink" d="M6.75 1.92v.16" />
      </g>
      <g data-part="middle" opacity="0">
        <path data-fill="ink" d="M12 1.92v.16" />
      </g>
      <g data-part="right" opacity="0">
        <path data-fill="ink" d="M17.25 1.92v.16" />
      </g>
      <g data-part="funnel">
        <path
          data-fill="solid"
          d="M6 4.4H18C20.08 4.4 21.08 4.7 21.08 5.84C21.08 7.48 18.22 9.64 15.75 11.92C14.65 12.94 14.35 13.62 14.35 15.1V17.47C14.35 18.54 14.1 18.91 13.13 19.38L11.46 20.18C10.16 20.8 9.65 20.44 9.65 19.07V15.1C9.65 13.62 9.35 12.94 8.25 11.92C5.78 9.64 2.92 7.48 2.92 5.84C2.92 4.7 3.92 4.4 6 4.4Z"
        />
        <g data-part="sift" opacity="0">
          <path data-fill="cutout" d="M12 8.65v.38" />
        </g>
      </g>
      <g data-part="drop" opacity="0">
        <path data-fill="ink" d="M12.1 22.15v.39" />
      </g>
    </AnimatedIcon>
  );
}
