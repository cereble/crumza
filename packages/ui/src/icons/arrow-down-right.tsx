import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow down right. */
export function ArrowDownRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-down-right">
      <g data-part="flight">
        <path data-fill="ink" d="M17.47 17.47L5.83 5.83" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M17.65 17.65C17.09 18.07 16.36 18.2 15.09 18.22Q11.39 18.28 7.61 18.06" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M17.65 17.65C18.07 17.09 18.2 16.36 18.22 15.09Q18.28 11.39 18.06 7.61" />
      </g>
    </AnimatedIcon>
  );
}
