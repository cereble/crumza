import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align center. */
export function AlignCenterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-center">
      <path data-part="first" data-fill="ink" d="M3.6 4.2H20.4" />
      <path data-part="second" data-fill="ink" d="M6.4 9.4H17.6" />
      <path data-part="third" data-fill="ink" d="M3.6 14.6H20.4" />
      <path data-part="last" data-fill="ink" d="M7.8 19.8H16.2" />
      <path data-part="cap" data-fill="ink" opacity="0" d="M12 2.41V2.83" />
      <path data-part="foot" data-fill="ink" opacity="0" d="M12 21.59V21.17" />
    </AnimatedIcon>
  );
}
