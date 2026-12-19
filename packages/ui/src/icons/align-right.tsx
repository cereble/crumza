import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align right. */
export function AlignRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-right">
      <path data-part="lead" data-fill="ink" d="M20.4 4.2h-16.8" />
      <path data-part="body" data-fill="ink" d="M20.4 9.4h-11.2" />
      <path data-part="line" data-fill="ink" d="M20.4 14.6h-16.8" />
      <path data-part="tail" data-fill="ink" d="M20.4 19.8h-8.4" />
      <path data-part="margin" data-fill="ink" opacity="0" d="M20.4 3.6V20.4" />
    </AnimatedIcon>
  );
}
