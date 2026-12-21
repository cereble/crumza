import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pennant. */
export function PennantIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pennant">
      <g data-part="cup">
        <path d="M3.77 18.56C2.94 18.87 2.53 19.18 2.53 19.79C2.53 21.03 5.23 21.73 8.99 21.73C12.75 21.73 15.45 21.03 15.45 19.79C15.45 19.18 15.04 18.87 14.21 18.56" />
      </g>
      <g data-part="pole">
        <path d="M7.44 18.06V5.36" />
        <g data-part="pennant">
          <path
            data-fill="solid"
            d="M7.44 12.53V5.36C7.44 2.81 8.61 2.19 10.82 3.12C14.18 4.53 16.38 5.88 19.38 6.58C21.27 7.02 21.35 8.53 19.47 9.05C16.25 9.94 15.11 11.68 11.94 12.41C10.17 12.82 8.7 12.86 7.44 12.53Z"
          />
        </g>
      </g>
      <g data-part="ball" opacity="0">
        <circle data-fill="always" stroke="none" cx="19.94" cy="15.51" r="1.38" />
      </g>
    </AnimatedIcon>
  );
}
