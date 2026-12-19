import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Quote. */
export function QuoteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="quote">
      <g data-part="opening">
        <path
          data-fill="solid"
          d="M3.18 13.65C3.18 9.72 4.68 7.21 7.82 5.98C8.84 5.58 9.52 6.07 9.52 7.14C9.52 8.07 9.28 8.42 8.44 8.83C7.26 9.41 6.55 10.14 6.26 11.22H6.98C9.2 11.22 10.02 12.04 10.02 14.26V15.15C10.02 17.37 9.2 18.19 6.98 18.19H6.22C4 18.19 3.18 17.37 3.18 15.15Z"
        />
      </g>
      <g data-part="echo">
        <path
          data-fill="solid"
          transform="translate(10.8)"
          d="M3.18 13.65C3.18 9.72 4.68 7.21 7.82 5.98C8.84 5.58 9.52 6.07 9.52 7.14C9.52 8.07 9.28 8.42 8.44 8.83C7.26 9.41 6.55 10.14 6.26 11.22H6.98C9.2 11.22 10.02 12.04 10.02 14.26V15.15C10.02 17.37 9.2 18.19 6.98 18.19H6.22C4 18.19 3.18 17.37 3.18 15.15Z"
        />
      </g>
    </AnimatedIcon>
  );
}
