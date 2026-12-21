import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Abacus. */
export function AbacusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="abacus">
      <g data-part="frame">
        <path data-fill="ink" d="M2.32 2.46V21.54M21.68 2.46V21.54" />
        <path d="M2.32 5.4H21.68M2.32 12H21.68M2.32 18.6H21.68" />
        <g data-part="upper-left">
          <path
            data-fill="surface"
            d="M7.38 3.56c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
        <g data-part="upper-right">
          <path
            data-fill="surface"
            d="M13.84 3.56c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
        <g data-part="center">
          <path
            data-fill="surface"
            d="M12 10.04c1.39 0 1.98 .53 1.98 1.96S13.39 13.96 12 13.96 10.02 13.43 10.02 12 10.61 10.04 12 10.04Z"
          />
        </g>
        <g data-part="lower-left">
          <path
            data-fill="surface"
            d="M10.16 16.76c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
        <g data-part="lower-right">
          <path
            data-fill="surface"
            d="M16.62 16.76c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
