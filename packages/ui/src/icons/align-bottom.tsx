import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align bottom. */
export function AlignBottomIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-bottom">
      <path
        data-part="rail"
        data-fill="ink"
        d="M3 20.68C3.64 20.97 4.33 21 5.72 21H18.28C19.67 21 20.36 20.97 21 20.68"
      />
      <path
        data-part="column"
        data-fill="solid"
        d="M4.8 14.18V6.02C4.8 4.16 5.36 3.6 7.22 3.6H7.46C9.32 3.6 9.88 4.16 9.88 6.02V14.18C9.88 16.04 9.32 16.6 7.46 16.6H7.22C5.36 16.6 4.8 16.04 4.8 14.18Z"
      />
      <path
        data-part="block"
        data-fill="solid"
        d="M14.12 14.18V10.42C14.12 8.56 14.68 8 16.54 8H16.78C18.64 8 19.2 8.56 19.2 10.42V14.18C19.2 16.04 18.64 16.6 16.78 16.6H16.54C14.68 16.6 14.12 16.04 14.12 14.18Z"
      />
    </AnimatedIcon>
  );
}
