import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mosaic. */
export function MosaicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mosaic">
      <path
        data-part="east"
        data-fill="solid"
        d="M17 3.5H18C19.938 3.5 20.5 4.062 20.5 6V7C20.5 8.938 19.938 9.5 18 9.5H17C15.062 9.5 14.5 8.938 14.5 7V6C14.5 4.062 15.062 3.5 17 3.5Z"
      />
      <path
        data-part="north"
        data-fill="solid"
        d="M6 3.5H7C8.938 3.5 9.5 4.062 9.5 6V7C9.5 8.938 8.938 9.5 7 9.5H6C4.062 9.5 3.5 8.938 3.5 7V6C3.5 4.062 4.062 3.5 6 3.5Z"
      />
      <path
        data-part="west"
        data-fill="solid"
        d="M6 14.5H7C8.938 14.5 9.5 15.062 9.5 17V18C9.5 19.938 8.938 20.5 7 20.5H6C4.062 20.5 3.5 19.938 3.5 18V17C3.5 15.062 4.062 14.5 6 14.5Z"
      />
      <circle data-part="guide" cx="17.5" cy="17.5" r="1.2" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}
