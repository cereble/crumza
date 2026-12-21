import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heart. */
export function HeartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart">
      <g data-part="beat">
        <g data-part="heart">
          <path
            data-fill="solid"
            d="M12 20.68C10.89 20.68 7.32 18.03 5.05 15.19C3.38 13.1 2.66 11.44 2.66 9.07C2.66 5.81 4.56 3.74 7.69 3.74C9.37 3.74 10.65 4.43 11.58 5.82C11.86 6.24 12.14 6.24 12.42 5.82C13.35 4.43 14.63 3.74 16.31 3.74C19.44 3.74 21.34 5.81 21.34 9.07C21.34 11.44 20.62 13.1 18.95 15.19C16.68 18.03 13.11 20.68 12 20.68Z"
          />
        </g>
      </g>
      <g data-part="first" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M3.6 5.51C3.04 5.51 .71 3.68 .71 2.19C.71 .55 2.65 .03 3.6 1.45C4.55 .03 6.49 .55 6.49 2.19C6.49 3.68 4.16 5.51 3.6 5.51Z"
        />
      </g>
      <g data-part="second" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M20.4 5.51C19.84 5.51 17.51 3.68 17.51 2.19C17.51 .55 19.45 .03 20.4 1.45C21.35 .03 23.29 .55 23.29 2.19C23.29 3.68 20.96 5.51 20.4 5.51Z"
        />
      </g>
    </AnimatedIcon>
  );
}
