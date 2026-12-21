import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Waving flag. */
export function WavingFlagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="waving-flag">
      <g data-part="mast">
        <path d="M6.43 18.31V2.17" />
        <g data-part="fly">
          <path
            data-fill="solid"
            d="M6.43 14.12V5.37C8.15 3.91 10.08 3.64 11.79 4.08C15.27 4.98 16.12 5.99 18.95 4.97C20.94 4.32 21.53 5.76 20.25 7C19.21 8.01 17.56 8.92 17.56 9.93C17.56 10.93 19.23 11.61 20.43 12.66C21.8 13.86 21.17 14.97 19.55 15.12C16.23 15.49 13.74 13.92 11.38 13.4C9.63 13.01 8.14 13.02 6.43 14.12Z"
          />
        </g>
      </g>
      <g>
        <path d="M2.14 21.69C3.84 20.4 4.52 18.58 6.43 18.58C8.91 18.58 9.72 21.3 12.75 21.3C14.84 21.3 15.34 20.02 17.71 20.02C19.26 20.02 20.19 20.9 21.53 21.65" />
      </g>
    </AnimatedIcon>
  );
}
