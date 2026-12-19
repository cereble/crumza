import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wrench. */
export function WrenchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wrench">
      <g data-part="tool">
        <path
          data-fill="solid"
          d="M4.44 19.56C5.74 20.86 7.24 20.68 8.36 19.56C9.01 18.91 10.62 16.62 11.22 16.02C11.98 15.26 12.58 15.15 13.65 15.37C15.79 15.81 17.57 15.68 19.12 14.13C20.52 12.73 21.08 11.55 20.38 10.85C19.84 10.31 19.24 10.29 18.51 11.02C16.56 12.97 15.35 13.07 13.14 10.86C10.93 8.65 11.03 7.44 12.98 5.49C13.71 4.76 13.69 4.16 13.15 3.62C12.45 2.92 11.27 3.48 9.87 4.88C8.32 6.43 8.19 8.21 8.63 10.35C8.85 11.42 8.74 12.02 7.98 12.78C7.38 13.38 5.09 14.99 4.44 15.64C3.32 16.76 3.14 18.26 4.44 19.56Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.4" cy="17.6" r="1.04" />
      </g>
      <path
        data-part="bolt"
        opacity="0"
        fill="currentColor"
        stroke="none"
        d="M18.35 7.09C18.51 7.37 18.51 7.51 18.35 7.79L17.75 8.84C17.61 9.085 17.46 9.17 17.18 9.17H15.94C15.66 9.17 15.51 9.085 15.37 8.84L14.77 7.79C14.61 7.51 14.61 7.37 14.77 7.09L15.37 6.04C15.51 5.795 15.66 5.71 15.94 5.71H17.18C17.46 5.71 17.61 5.795 17.75 6.04Z"
      />
    </AnimatedIcon>
  );
}
