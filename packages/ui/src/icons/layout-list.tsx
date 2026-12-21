import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layout list. */
export function LayoutListIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list">
      <path
        data-part="top-tile"
        data-fill="solid"
        d="M5.15 3.58C6.47 3.58 6.82 3.93 6.82 5.25C6.82 6.57 6.47 6.92 5.15 6.92C3.83 6.92 3.48 6.57 3.48 5.25C3.48 3.93 3.83 3.58 5.15 3.58Z"
      />
      <path data-part="top-line" data-fill="ink" d="M10.84 5.25H20.86" />
      <path
        data-part="middle-tile"
        data-fill="solid"
        d="M5.15 10.33C6.47 10.33 6.82 10.68 6.82 12C6.82 13.32 6.47 13.67 5.15 13.67C3.83 13.67 3.48 13.32 3.48 12C3.48 10.68 3.83 10.33 5.15 10.33Z"
      />
      <path data-part="middle-line" data-fill="ink" d="M10.84 12H20.86" />
      <path
        data-part="bottom-tile"
        data-fill="solid"
        d="M5.15 17.08C6.47 17.08 6.82 17.43 6.82 18.75C6.82 20.07 6.47 20.42 5.15 20.42C3.83 20.42 3.48 20.07 3.48 18.75C3.48 17.43 3.83 17.08 5.15 17.08Z"
      />
      <path data-part="bottom-line" data-fill="ink" d="M10.84 18.75H20.86" />
    </AnimatedIcon>
  );
}
