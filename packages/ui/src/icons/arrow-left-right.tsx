import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow left right. */
export function ArrowLeftRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-right">
      <g data-part="east-rail">
        <path data-fill="ink" d="M18.68 7L5.26 7" />
      </g>
      <g data-part="east-inner">
        <path data-fill="ink" d="M18.92 7C18.71 7.69 18.28 8.12 17.77 8.64Q16.42 10.02 15.1 11.17" />
      </g>
      <g data-part="east-outer">
        <path data-fill="ink" d="M18.92 7C18.71 6.31 18.28 5.88 17.77 5.36Q16.42 3.98 15.1 2.83" />
      </g>
      <g data-part="west-rail">
        <path data-fill="ink" d="M5.32 17L18.74 17" />
      </g>
      <g data-part="west-inner">
        <path data-fill="ink" d="M5.08 17C5.29 16.31 5.72 15.88 6.23 15.36Q7.58 13.98 8.9 12.83" />
      </g>
      <g data-part="west-outer">
        <path data-fill="ink" d="M5.08 17C5.29 17.69 5.72 18.12 6.23 18.64Q7.58 20.02 8.9 21.17" />
      </g>
    </AnimatedIcon>
  );
}
