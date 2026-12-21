import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Play pause. */
export function PlayPauseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="play-pause">
      <path
        data-part="play"
        data-fill="solid"
        d="M2.74 8.44C2.74 5.91 4.01 5.6 6.07 6.97L11.04 10.15C12.92 11.4 12.92 12.6 11.04 13.85L6.07 17.03C4.01 18.4 2.74 18.09 2.74 15.56Z"
      />
      <path data-part="upper" data-fill="ink" d="M16.45 6.8V17.2" />
      <path data-part="lower" data-fill="ink" d="M20.88 6.8V17.2" />
    </AnimatedIcon>
  );
}
