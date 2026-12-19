import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Anchor. */
export function AnchorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="anchor">
      <path
        data-part="ring"
        data-fill="ink"
        d="M9.29 5.85C9.29 4.18 10.25 3.38 12 3.38S14.71 4.18 14.71 5.85C14.71 7.52 13.52 8.51 12 8.51S9.29 7.52 9.29 5.85Z"
      />
      <g data-part="anchor">
        <path data-fill="ink" d="M12 8.51V21.25M7.48 12.19H16.52" />
        <path data-fill="ink" d="M4.31 14.78C5.16 18.48 7.82 20.47 12 21.25C16.18 20.47 18.84 18.48 19.69 14.78" />
        <path
          data-fill="solid"
          d="M2.91 18.1L3.79 15.13Q4.07 14.32 4.88 14.63L7.54 15.84M21.09 18.1L20.21 15.13Q19.93 14.32 19.12 14.63L16.46 15.84"
        />
      </g>
    </AnimatedIcon>
  );
}
