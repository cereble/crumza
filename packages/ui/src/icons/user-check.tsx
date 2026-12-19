import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User check. */
export function UserCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M9 2.8C11.63 2.8 12.54 3.94 12.54 6.26C12.54 8.77 11.11 10.32 9 10.32S5.46 8.77 5.46 6.26C5.46 3.94 6.37 2.8 9 2.8Z"
        />
      </g>
      <g data-part="shoulders">
        <path
          data-fill="solid"
          d="M9 14.28C13.4 14.28 15.74 16.03 15.74 18.95C15.74 20.51 15.07 21.14 13.41 21.14H4.59C2.93 21.14 2.26 20.51 2.26 18.95C2.26 16.03 4.6 14.28 9 14.28Z"
        />
      </g>
      <g data-part="check">
        <path data-fill="ink" d="M16.54 8.29L17.82 9.63Q18.48 10.32 19.04 9.55L21.59 6.04" />
      </g>
    </AnimatedIcon>
  );
}

/** Approved user. */
export function UserCheckIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check-2">
      <g data-part="profile">
        <g data-part="head">
          <path
            data-fill="solid"
            d="M6.91 2.85C9.35 2.85 10.25 3.99 10.25 6.31C10.25 8.8 8.96 10.24 6.91 10.24S3.57 8.8 3.57 6.31C3.57 3.99 4.47 2.85 6.91 2.85Z"
          />
        </g>
        <path
          data-fill="solid"
          d="M6.91 14.38C10.11 14.38 12.04 16.24 12.04 18.95C12.04 20.51 11.37 21.14 9.71 21.14H4.11C2.45 21.14 1.78 20.51 1.78 18.95C1.78 16.24 3.71 14.38 6.91 14.38Z"
        />
      </g>
      <g data-part="badge">
        <path
          stroke="none"
          fill="currentColor"
          data-fill="always"
          d="M17.97 5.81C21.22 5.81 23.27 7.86 23.27 11.11S21.22 16.41 17.97 16.41S12.67 14.36 12.67 11.11S14.72 5.81 17.97 5.81ZM15.24 11.86L16.68 13.36Q17.5 14.21 18.27 13.31L20.83 10.27A.86 .86 0 0 0 19.51 9.16L17.42 11.65L16.48 10.67A.86 .86 0 0 0 15.24 11.86Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Verified ID. */
export function UserCheckIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check-3">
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
