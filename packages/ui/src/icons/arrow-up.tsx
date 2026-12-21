import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow up. */
export function ArrowUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up">
      <g data-part="flight">
        <path data-fill="ink" d="M12 4.84L12 19.45" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M12 4.55C13.11 4.91 13.71 5.48 14.58 6.32Q17 8.65 18.98 11.18" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M12 4.55C10.89 4.91 10.29 5.48 9.42 6.32Q7 8.65 5.02 11.18" />
      </g>
    </AnimatedIcon>
  );
}
