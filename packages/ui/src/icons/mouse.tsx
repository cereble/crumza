import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mouse. */
export function MouseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mouse">
      <path
        data-part="body"
        data-fill="solid"
        d="M12 3.01C16.43 3.01 17.91 4.88 18.18 9.47L18.46 14.23C18.74 18.99 16.65 20.99 12 20.99C7.35 20.99 5.26 18.99 5.54 14.23L5.82 9.47C6.09 4.88 7.57 3.01 12 3.01Z"
      />
      <path data-part="scroll" data-fill="cutout" d="M11.8 7.35a.2 .2 0 0 1 .4 0v2.74a.2 .2 0 0 1 -.4 0Z" />
    </AnimatedIcon>
  );
}
