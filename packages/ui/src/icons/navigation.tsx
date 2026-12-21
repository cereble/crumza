import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Navigation. */
export function NavigationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation">
      <path data-part="near" data-fill="ink" opacity="0" d="M8.39 15.61 6.69 17.31" />
      <path data-part="far" data-fill="ink" opacity="0" d="M3.81 20.19 2.57 21.43" />
      <path
        data-part="pointer"
        data-fill="solid"
        d="M9.97 4.9C10.63 3.34 11.04 2.84 12 2.84S13.37 3.34 14.03 4.9L19 16.7C19.90 18.84 18.72 20.13 16.77 19.07L13.9 17.51C12.52 16.76 11.48 16.76 10.1 17.51L7.23 19.07C5.28 20.13 4.1 18.84 5 16.7Z"
      />
    </AnimatedIcon>
  );
}
