import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Grip horizontal. */
export function GripHorizontalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="grip-horizontal">
      <path
        data-part="left-column"
        data-fill="bead"
        d="M4.605 15.32c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755ZM4.605 8.68c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
      <path
        data-part="middle-column"
        data-fill="bead"
        d="M11.245 15.32c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755ZM11.245 8.68c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
      <path
        data-part="bottom-dot"
        data-fill="bead"
        d="M17.885 15.32c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
      <path
        data-part="top-dot"
        data-fill="bead"
        d="M17.885 8.68c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
    </AnimatedIcon>
  );
}
