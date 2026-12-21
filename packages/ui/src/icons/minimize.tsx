import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minimize. */
export function MinimizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize">
      <path data-part="top-left" data-fill="ink" d="M3.2 8.68H4.96C7.787 8.68 8.68 7.787 8.68 4.96V3.2" />
      <path data-part="top-right" data-fill="ink" d="M20.8 8.68H19.04C16.213 8.68 15.32 7.787 15.32 4.96V3.2" />
      <path data-part="bottom-left" data-fill="ink" d="M3.2 15.32H4.96C7.787 15.32 8.68 16.213 8.68 19.04V20.8" />
      <path data-part="bottom-right" data-fill="ink" d="M20.8 15.32H19.04C16.213 15.32 15.32 16.213 15.32 19.04V20.8" />
      <path data-part="dash" opacity="0" d="M10.5 12H13.5" />
    </AnimatedIcon>
  );
}
