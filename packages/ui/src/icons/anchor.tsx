import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Anchor, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function AnchorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="anchor">
      <g data-part="ripple">
        <path d="M6 22.5H3M18 22.5h3" />
      </g>
      <g data-part="drop">
        <g data-part="anchor">
          <circle cx="12" cy="4.5" r="2" />
          <path d="M12 6.5V21" />
          <path d="M8.5 10.5h7" />
          <path d="M4 13a8 8 0 0 0 16 0" />
          <path d="M2.25 15.25 4 13l2.25 1.5M21.75 15.25 20 13l-2.25 1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
