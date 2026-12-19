import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flag. */
export function FlagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag">
      <g data-part="banner">
        <path
          data-fill="solid"
          d="M4.15 21.4V5.64C4.15 3.76 5.74 2.92 8.43 2.92C11.7 2.92 13.08 4.93 16.63 4.93C17.84 4.93 18.83 4.39 19.64 4.65C20.35 4.88 20.57 5.48 20.57 6.64V13.63C20.57 15.68 19.05 16.36 16.63 16.36C13.23 16.36 11.77 14.35 8.43 14.35C6.93 14.35 5.4 14.87 4.15 15.72"
        />
        <g data-part="check" opacity="0">
          <path data-fill="cutout" d="M8.06 8.68C9.48 9.63 9.95 11.22 11.04 11.41C12.44 11.65 13.45 9.47 16.27 8.06" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pennant. */
export function FlagIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag-2">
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

/** Waving flag. */
export function FlagIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag-3">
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
