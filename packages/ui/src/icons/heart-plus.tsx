import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heart plus. */
export function HeartPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-plus">
      <path
        data-part="heart"
        data-fill="solid"
        d="M12 20.18C11.38 20.18 10.74 19.81 9.64 19.04C6.24 16.66 2.94 13.31 2.94 9.14C2.94 6.05 4.88 3.96 7.81 3.96C9.04 3.96 10.03 4.66 10.88 5.34C11.58 5.9 12.42 5.9 13.12 5.34C13.97 4.66 14.96 3.96 16.19 3.96C19.12 3.96 21.06 6.05 21.06 9.14C21.06 13.31 17.76 16.66 14.36 19.04C13.26 19.81 12.62 20.18 12 20.18Z"
      />
      <path data-part="cross" data-fill="cutout" d="M8.96 12h6.08M12 8.96v6.08" />
    </AnimatedIcon>
  );
}
