import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow down left. */
export function ArrowDownLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-down-left">
      <g data-part="flight">
        <path data-fill="ink" d="M6.53 17.47L18.17 5.83" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M6.35 17.65C5.93 17.09 5.8 16.36 5.78 15.09Q5.72 11.39 5.94 7.61" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M6.35 17.65C6.91 18.07 7.64 18.2 8.91 18.22Q12.61 18.28 16.39 18.06" />
      </g>
    </AnimatedIcon>
  );
}
