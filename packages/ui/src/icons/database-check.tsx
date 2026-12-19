import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Database check. */
export function DatabaseCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="database-check">
      <g data-part="stack">
        <path data-fill="solid" d="M4.15 5.66C4.15 2.2 19.85 2.2 19.85 5.66V18.3C19.85 21.8 4.15 21.8 4.15 18.3Z" />
        <path d="M4.15 5.66C4.15 6.23 4.79 6.85 5.75 7.25M19.85 5.66C19.85 6.23 19.21 6.85 18.25 7.25" />
        <path data-fill="cutout" d="M5.75 7.25C9.21 8.69 14.79 8.69 18.25 7.25" />
      </g>
      <path data-part="short" data-fill="cutout" d="M8.39 14.22 11 16.83" />
      <path data-part="long" data-fill="cutout" d="M11 16.83 15.4 12.43" />
    </AnimatedIcon>
  );
}
