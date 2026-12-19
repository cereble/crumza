import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Person heart. */
export function PersonHeartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="person-heart">
      <path
        data-part="face"
        data-fill="solid"
        d="M7.42 2.56C9.24 2.56 10.24 3.49 10.24 5.38C10.24 7.18 9.19 8.25 7.42 8.25C5.65 8.25 4.6 7.18 4.6 5.38C4.6 3.49 5.6 2.56 7.42 2.56Z"
      />
      <path
        data-part="coat"
        data-fill="solid"
        d="M7.29 11.37C8.95 11.37 9.72 12.01 10.26 13.47C10.31 13.95 10.37 14.62 10.37 15.43V18.53C10.37 20.48 9.67 21.19 7.54 21.19C5.6 21.19 5.16 20.6 4.93 18.87L4.86 18.34C4.77 17.57 4 17.56 3.33 17.16C2.81 16.85 2.57 16.34 2.57 15.52C2.57 12.97 4.11 11.37 7.29 11.37Z"
      />
      <path data-part="palm" d="M10.3 13.8C11.94 16.19 13.41 17.31 15.79 17.26C17.68 17.22 19.1 16.67 20.43 15.66" />
      <path
        data-part="token"
        data-fill="solid"
        d="M17.39 13.81C16.57 13.81 13.34 11.55 13.34 9.02C13.34 7.54 14.14 6.71 15.31 6.71C16.16 6.71 16.77 7.2 17.18 8.03Q17.39 8.46 17.6 8.03C18.01 7.2 18.62 6.71 19.47 6.71C20.64 6.71 21.44 7.54 21.44 9.02C21.44 11.55 18.21 13.81 17.39 13.81Z"
      />
    </AnimatedIcon>
  );
}
