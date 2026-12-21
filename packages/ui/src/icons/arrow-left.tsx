import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow left. */
export function ArrowLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left">
      <g data-part="flight">
        <path data-fill="ink" d="M4.84 12H19.45" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M4.55 12C4.91 10.89 5.48 10.29 6.32 9.42Q8.65 7 11.18 5.02" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M4.55 12C4.91 13.11 5.48 13.71 6.32 14.58Q8.65 17 11.18 18.98" />
      </g>
    </AnimatedIcon>
  );
}
