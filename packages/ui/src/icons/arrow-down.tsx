import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow down. */
export function ArrowDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-down">
      <g data-part="flight">
        <path data-fill="ink" d="M12 19.16L12 4.55" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M12 19.45C10.89 19.09 10.29 18.52 9.42 17.68Q7 15.35 5.02 12.82" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M12 19.45C13.11 19.09 13.71 18.52 14.58 17.68Q17 15.35 18.98 12.82" />
      </g>
    </AnimatedIcon>
  );
}
