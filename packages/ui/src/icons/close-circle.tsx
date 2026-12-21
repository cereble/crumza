import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Close circle. */
export function CloseCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="close-circle">
      <circle data-part="rim" data-fill="solid" cx="12" cy="12" r="9.25" />
      <path data-part="falling" data-fill="cutout" d="M8.8 8.8l6.4 6.4" />
      <path data-part="rising" data-fill="cutout" d="M8.8 15.2l6.4-6.4" />
    </AnimatedIcon>
  );
}
