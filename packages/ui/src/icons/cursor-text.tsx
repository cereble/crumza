import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cursor text. */
export function CursorTextIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cursor-text">
      <path
        data-part="caret"
        data-fill="ink"
        d="M8.37 3.55H9.03C11.24 3.55 12 4.32 12 6.62V17.38C12 19.68 11.24 20.45 9.03 20.45H8.37M15.63 3.55H14.97C12.76 3.55 12 4.32 12 6.62M12 17.38C12 19.68 12.76 20.45 14.97 20.45H15.63M10.42 12H13.58"
      />
      <path
        data-part="letter-h"
        opacity="0"
        d="M3.52 6.88V16.78M3.52 13.14C3.52 11.39 4.45 10.62 5.97 10.62C7.57 10.62 8.18 11.37 8.18 13.08V16.78"
      />
      <path data-part="letter-i" opacity="0" d="M11.49 10.82V16.78" />
      <path data-part="dot" opacity="0" d="M11.38 6.62h.22v.22h-.22Z" />
    </AnimatedIcon>
  );
}
