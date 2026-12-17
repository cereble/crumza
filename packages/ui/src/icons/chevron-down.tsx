import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron down, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChevronDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-down">
      <g data-part="echo-1">
        <path data-fill="solid" d="M6 9l6 6 6-6" />
      </g>
      <g data-part="echo-2">
        <path data-fill="solid" d="M6 9l6 6 6-6" />
      </g>
      <g data-part="chev">
        <path data-fill="solid" d="M6 9l6 6 6-6" />
      </g>
    </AnimatedIcon>
  );
}

/** Chevron down 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChevronDownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-down-3">
      <g data-part="a">
        <path data-fill="solid" d="M7 6l5 5 5-5" />
      </g>
      <g data-part="b">
        <path data-fill="solid" d="M7 13l5 5 5-5" />
      </g>
      <g data-part="ghost">
        <path d="M7 13l5 5 5-5" />
      </g>
    </AnimatedIcon>
  );
}
