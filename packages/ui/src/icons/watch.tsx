import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Watch. */
export function WatchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="watch">
      <path
        data-fill="solid"
        d="M7.2 5.86L7.42 4.24C7.65 2.6 8.2 2.16 9.99 2.16H12.23C14.02 2.16 14.57 2.6 14.8 4.24L15.02 5.86M7.2 18.14L7.42 19.76C7.65 21.4 8.2 21.84 9.99 21.84H12.23C14.02 21.84 14.57 21.4 14.8 19.76L15.02 18.14"
      />
      <g data-part="crown">
        <path d="M16.06 12H19.26" />
        <path data-fill="ink" d="M19.58 10.61V13.39" />
      </g>
      <path
        data-fill="surface"
        d="M9.03 5.61H13.19C16.81 5.61 18.05 6.85 18.05 10.47V13.53C18.05 17.15 16.81 18.39 13.19 18.39H9.03C5.41 18.39 4.17 17.15 4.17 13.53V10.47C4.17 6.85 5.41 5.61 9.03 5.61Z"
      />
      <path data-part="hour" data-fill="cutout" d="M11.11 12L13.396 13.32" />
      <path data-part="minute" data-fill="cutout" d="M11.11 12V8.72" />
    </AnimatedIcon>
  );
}
