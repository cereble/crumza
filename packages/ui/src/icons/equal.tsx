import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Equal. */
export function EqualIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="equal">
      <path data-part="upper" data-fill="ink" d="M4 8.375H20" />
      <path data-part="lower" data-fill="ink" d="M4 15.625H20" />
    </AnimatedIcon>
  );
}
