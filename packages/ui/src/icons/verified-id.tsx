import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Verified ID. */
export function VerifiedIdIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="verified-id">
      <g data-part="card">
        <path
          data-fill="solid"
          d="M6.62 3.58H17.38C20.91 3.58 22.16 4.83 22.16 8.36V15.64C22.16 19.17 20.91 20.42 17.38 20.42H6.62C3.09 20.42 1.84 19.17 1.84 15.64V8.36C1.84 4.83 3.09 3.58 6.62 3.58Z"
        />
        <path
          data-fill="hole"
          d="M8.31 7.35C9.39 7.35 9.97 7.97 9.97 9.01C9.97 10.14 9.34 10.78 8.31 10.78S6.65 10.14 6.65 9.01C6.65 7.97 7.23 7.35 8.31 7.35Z"
        />
        <path data-fill="cutout" d="M5.85 16.46V16.28C5.85 15 6.87 14.51 8.31 14.51S10.77 15 10.77 16.28V16.46" />
        <g data-part="stamp">
          <path data-fill="cutout" d="M13.67 12.07L14.89 13.4Q15.56 14.13 16.13 13.35L18.31 10.37" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
