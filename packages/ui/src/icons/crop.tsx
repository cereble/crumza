import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crop. */
export function CropIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop">
      <path data-part="guides" opacity="0" d="M10.11 9.25V14.75M13.89 9.25V14.75" />
      <path data-part="guide-top" data-fill="ink" d="M3.85 7.25H13.57C16 7.25 16.75 8 16.75 10.43V20.15" />
      <path data-part="guide-bottom" data-fill="ink" d="M20.15 16.75H10.43C8 16.75 7.25 16 7.25 13.57V3.85" />
    </AnimatedIcon>
  );
}
