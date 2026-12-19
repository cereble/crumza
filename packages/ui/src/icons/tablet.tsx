import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tablet. */
export function TabletIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tablet">
      <path
        data-part="screen"
        data-fill="solid"
        d="M10.38 2.86H13.62C17.512 2.86 19.18 4.528 19.18 8.42V15.58C19.18 19.472 17.512 21.14 13.62 21.14H10.38C6.488 21.14 4.82 19.472 4.82 15.58V8.42C4.82 4.528 6.488 2.86 10.38 2.86Z"
      />
      <path data-part="gesture" data-fill="cutout" d="M9.94 17.36H14.06" />
    </AnimatedIcon>
  );
}
