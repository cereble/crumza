import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Align left. */
export function AlignLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="align-left">
      <path data-part="lead" data-fill="ink" d="M3.6 4.2h16.8" />
      <path data-part="body" data-fill="ink" d="M3.6 9.4h11.2" />
      <path data-part="line" data-fill="ink" d="M3.6 14.6h16.8" />
      <path data-part="tail" data-fill="ink" d="M3.6 19.8h8.4" />
      <path data-part="margin" data-fill="ink" opacity="0" d="M3.6 3.6V20.4" />
    </AnimatedIcon>
  );
}
