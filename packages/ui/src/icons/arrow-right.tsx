import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow right. */
export function ArrowRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right">
      <g data-part="flight">
        <path data-fill="ink" d="M19.16 12L4.55 12" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M19.45 12C19.09 13.11 18.52 13.71 17.68 14.58Q15.35 17 12.82 18.98" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M19.45 12C19.09 10.89 18.52 10.29 17.68 9.42Q15.35 7 12.82 5.02" />
      </g>
    </AnimatedIcon>
  );
}
