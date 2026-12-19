import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Octagon. */
export function OctagonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="octagon">
      <path
        data-part="token"
        data-fill="solid"
        d="M9.4 2.95H14.6C15.5 2.95 15.93 3.13 16.56 3.76L20.24 7.44C20.87 8.07 21.05 8.5 21.05 9.4V14.6C21.05 15.5 20.87 15.93 20.24 16.56L16.56 20.24C15.93 20.87 15.5 21.05 14.6 21.05H9.4C8.5 21.05 8.07 20.87 7.44 20.24L3.76 16.56C3.13 15.93 2.95 15.5 2.95 14.6V9.4C2.95 8.5 3.13 8.07 3.76 7.44L7.44 3.76C8.07 3.13 8.5 2.95 9.4 2.95Z"
      />
      <path
        data-part="crown"
        data-fill="cutout"
        opacity="0"
        d="M12 11.7C10.1 11.7 9.12 10.75 9.12 9.26C9.12 7.79 10.16 6.85 12 6.85C13.84 6.85 14.88 7.79 14.88 9.26C14.88 10.75 13.9 11.7 12 11.7Z"
      />
      <path
        data-part="bowl"
        data-fill="cutout"
        opacity="0"
        d="M12 11.7C14.08 11.7 15.18 12.76 15.18 14.4C15.18 16.14 14.08 17.15 12 17.15C9.92 17.15 8.82 16.14 8.82 14.4C8.82 12.76 9.92 11.7 12 11.7Z"
      />
    </AnimatedIcon>
  );
}
