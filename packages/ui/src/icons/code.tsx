import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Code. */
export function CodeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="code">
      <path data-part="left-upper" data-fill="ink" d="M2.96 12L5.36 8.8" />
      <path data-part="left-upper-tip" data-fill="ink" d="M5.36 8.8L6.68 7.04" />
      <path data-part="left-lower" data-fill="ink" d="M2.96 12L5.36 15.2" />
      <path data-part="left-lower-tip" data-fill="ink" d="M5.36 15.2L6.68 16.96" />
      <path data-part="right-upper" data-fill="ink" d="M21.04 12L18.64 8.8" />
      <path data-part="right-upper-tip" data-fill="ink" d="M18.64 8.8L17.32 7.04" />
      <path data-part="right-lower" data-fill="ink" d="M21.04 12L18.64 15.2" />
      <path data-part="right-lower-tip" data-fill="ink" d="M18.64 15.2L17.32 16.96" />
      <path data-part="slash-top" data-fill="ink" d="M13.83 4.68L11.92 12.32" />
      <path data-part="slash-bottom" data-fill="ink" d="M10.17 19.32L12.08 11.68" />
    </AnimatedIcon>
  );
}
