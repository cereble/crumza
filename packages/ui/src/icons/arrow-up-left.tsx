import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow up left. */
export function ArrowUpLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-left">
      <g data-part="flight">
        <path data-fill="ink" d="M6.53 6.53L18.17 18.17" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M6.35 6.35C6.91 5.93 7.64 5.8 8.91 5.78Q12.61 5.72 16.39 5.94" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M6.35 6.35C5.93 6.91 5.8 7.64 5.78 8.91Q5.72 12.61 5.94 16.39" />
      </g>
    </AnimatedIcon>
  );
}
