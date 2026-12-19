import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Grip vertical. */
export function GripVerticalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="grip-vertical">
      <path
        data-part="top-row"
        data-fill="bead"
        d="M7.925 5.36c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755ZM14.565 5.36c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
      <path
        data-part="middle-row"
        data-fill="bead"
        d="M7.925 12c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755ZM14.565 12c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
      <path
        data-part="left-dot"
        data-fill="bead"
        d="M7.925 18.64c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
      <path
        data-part="right-dot"
        data-fill="bead"
        d="M14.565 18.64c0 -0.615 0.14 -0.755 0.755 -0.755s0.755 0.14 0.755 0.755 -0.14 0.755 -0.755 0.755 -0.755 -0.14 -0.755 -0.755Z"
      />
    </AnimatedIcon>
  );
}
