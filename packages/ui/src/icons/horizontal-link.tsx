import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Horizontal link. */
export function HorizontalLinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="horizontal-link">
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
