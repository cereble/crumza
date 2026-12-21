import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** More. */
export function MoreIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more">
      <g data-part="upper-row" opacity="0">
        <path data-fill="ink" d="M10.22 5.12H20.46" />
      </g>
      <g data-part="middle-row" opacity="0">
        <path data-fill="ink" d="M10.22 12H17.84" />
      </g>
      <g data-part="lower-row" opacity="0">
        <path data-fill="ink" d="M10.22 18.88H19.17" />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          d="M4.63 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
        />
      </g>
      <g data-part="middle">
        <path
          data-fill="solid"
          d="M12 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
        />
      </g>
      <g data-part="right">
        <g data-part="drop">
          <path
            data-fill="solid"
            d="M19.37 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
