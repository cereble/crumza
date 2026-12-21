import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Approved user. */
export function ApprovedUserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="approved-user">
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
