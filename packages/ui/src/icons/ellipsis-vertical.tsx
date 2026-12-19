import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ellipsis vertical. */
export function EllipsisVerticalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ellipsis-vertical">
      <path
        data-part="top-dot"
        data-fill="solid"
        d="M12 2.89c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
      />
      <path
        data-part="centre-dot"
        data-fill="solid"
        d="M12 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
      />
      <path
        data-part="bottom-dot"
        data-fill="solid"
        d="M12 17.63c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
      />
      <path data-part="upper-row" opacity="0" data-fill="ink" d="M10.22 5.12H20.46" />
      <path data-part="lower-row" opacity="0" data-fill="ink" d="M10.22 18.88H19.17" />
      <path data-part="middle-row" opacity="0" data-fill="ink" d="M10.22 12H14.24" />
      <g data-part="submenu" opacity="0">
        <path data-part="upper-arm" data-fill="ink" d="M18.18 9.91L20.31 12" />
        <path data-part="lower-arm" data-fill="ink" d="M18.18 14.09L20.31 12" />
      </g>
    </AnimatedIcon>
  );
}
