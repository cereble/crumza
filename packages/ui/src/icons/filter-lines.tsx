import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Filter lines. */
export function FilterLinesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter-lines">
      <path data-part="top-left" data-fill="ink" d="M4.84 5.6C6.36 6.04 8.76 6.06 11.88 6.06" />
      <path data-part="top-right" data-fill="ink" d="M19.16 5.6C17.64 6.04 15.24 6.06 12.12 6.06" />
      <path data-part="middle-left" data-fill="ink" d="M7.34 11.76C8.38 11.96 10.06 12 11.88 12" />
      <path data-part="middle-right" data-fill="ink" d="M16.66 11.76C15.62 11.96 13.94 12 12.12 12" />
      <path data-part="lower-left" data-fill="ink" d="M9.77 17.96Q10.56 18.06 11.88 18.06" />
      <path data-part="lower-right" data-fill="ink" d="M14.23 17.96Q13.44 18.06 12.12 18.06" />
      <circle
        data-part="bead"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        opacity="0"
        cx="12"
        cy="2"
        r="1.29"
      />
    </AnimatedIcon>
  );
}
