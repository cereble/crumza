import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow up right. */
export function ArrowUpRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-right">
      <g data-part="flight">
        <path data-fill="ink" d="M17.47 6.53L5.83 18.17" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M17.65 6.35C18.07 6.91 18.2 7.64 18.22 8.91Q18.28 12.61 18.06 16.39" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M17.65 6.35C17.09 5.93 16.36 5.8 15.09 5.78Q11.39 5.72 7.61 5.94" />
      </g>
    </AnimatedIcon>
  );
}
