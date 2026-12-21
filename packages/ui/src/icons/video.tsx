import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Video. */
export function VideoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video">
      <path
        data-part="barrel"
        data-fill="solid"
        d="M13.2 10.79L19.15 7.53C20.56 6.76 21.16 7.11 21.16 8.72V15.28C21.16 16.89 20.56 17.24 19.15 16.47L13.2 13.21Z"
      />
      <g data-part="recorder">
        <path
          data-fill="surface"
          d="M7.11 5.99H10.47C13.78 5.99 14.91 7.12 14.91 10.43V13.57C14.91 16.88 13.78 18.01 10.47 18.01H7.11C3.8 18.01 2.67 16.88 2.67 13.57V10.43C2.67 7.12 3.8 5.99 7.11 5.99Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.99" cy="10.26" r="1.39" />
      </g>
    </AnimatedIcon>
  );
}
