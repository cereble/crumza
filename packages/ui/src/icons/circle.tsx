import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Circle. */
export function CircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circle">
      <path data-part="join" data-fill="solid" stroke="none" d="M9.6 3.15H14.4V20.85H9.6Z" />
      <path data-part="west" data-fill="solid" d="M12 2.75A9.25 9.25 0 1 0 12 21.25" />
      <path data-part="west-spoke" opacity="0" d="M12 12V21.25" />
      <path data-part="east" data-fill="solid" d="M12 2.75A9.25 9.25 0 1 1 12 21.25" />
      <path data-part="east-spoke" opacity="0" d="M12 12V21.25" />
    </AnimatedIcon>
  );
}
