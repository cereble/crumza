import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flash off. */
export function FlashOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flash-off">
      <g data-part="crown">
        <path
          data-fill="solid"
          d="M11.24 4.94L13 3.25C14.17 2.12 14.97 2.56 14.71 4.15L14.23 7.05Q14.02 8.34 15.41 8.34H19.09C21.01 8.34 21.28 9.22 19.92 10.76L18.48 12.18"
        />
        <path data-fill="solid" stroke="none" d="M10.639 5.541L17.879 12.781L18.71 11.95L11.47 4.71Z" />
      </g>
      <path
        data-part="point"
        data-fill="solid"
        d="M8.54 8.54L4.14 13.03C2.77 14.43 3.02 15.57 5.11 15.57H9.04Q10.22 15.57 10.03 16.82L9.59 19.72C9.36 21.26 10.01 21.63 11.19 20.43L15.82 15.82"
      />
      <path data-part="bar" data-fill="ink" d="M3.8 3.8L20.2 20.2" />
    </AnimatedIcon>
  );
}
