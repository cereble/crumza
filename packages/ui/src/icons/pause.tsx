import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pause. */
export function PauseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pause">
      <path
        data-part="left"
        data-fill="solid"
        d="M7.35 4.37H7.65C9.2 4.37 9.73 4.9 9.73 6.45V17.55C9.73 19.1 9.2 19.63 7.65 19.63H7.35C5.8 19.63 5.27 19.1 5.27 17.55V6.45C5.27 4.9 5.8 4.37 7.35 4.37Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M16.35 4.37H16.65C18.2 4.37 18.73 4.9 18.73 6.45V17.55C18.73 19.1 18.2 19.63 16.65 19.63H16.35C14.8 19.63 14.27 19.1 14.27 17.55V6.45C14.27 4.9 14.8 4.37 16.35 4.37Z"
      />
    </AnimatedIcon>
  );
}
