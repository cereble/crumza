import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Slash. */
export function SlashIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="slash">
      <path data-part="upper" data-fill="ink" d="M13.25 10.26C14.52 8.31 15.66 6.35 16.71 4.27" />
      <path data-part="lower" data-fill="ink" d="M13.25 10.26C11.04 13.652 8.94 16.56 7.29 19.73" />
    </AnimatedIcon>
  );
}
