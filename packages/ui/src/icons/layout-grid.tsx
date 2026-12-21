import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layout grid. */
export function LayoutGridIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-grid">
      <path
        data-part="northwest"
        data-fill="solid"
        d="M6.42 3.78H7.58C9.626 3.78 10.22 4.374 10.22 6.42V7.58C10.22 9.626 9.626 10.22 7.58 10.22H6.42C4.374 10.22 3.78 9.626 3.78 7.58V6.42C3.78 4.374 4.374 3.78 6.42 3.78Z"
      />
      <path
        data-part="northeast"
        data-fill="solid"
        d="M16.42 3.78H17.58C19.626 3.78 20.22 4.374 20.22 6.42V7.58C20.22 9.626 19.626 10.22 17.58 10.22H16.42C14.374 10.22 13.78 9.626 13.78 7.58V6.42C13.78 4.374 14.374 3.78 16.42 3.78Z"
      />
      <path
        data-part="southeast"
        data-fill="solid"
        d="M16.42 13.78H17.58C19.626 13.78 20.22 14.374 20.22 16.42V17.58C20.22 19.626 19.626 20.22 17.58 20.22H16.42C14.374 20.22 13.78 19.626 13.78 17.58V16.42C13.78 14.374 14.374 13.78 16.42 13.78Z"
      />
      <path
        data-part="southwest"
        data-fill="solid"
        d="M6.42 13.78H7.58C9.626 13.78 10.22 14.374 10.22 16.42V17.58C10.22 19.626 9.626 20.22 7.58 20.22H6.42C4.374 20.22 3.78 19.626 3.78 17.58V16.42C3.78 14.374 4.374 13.78 6.42 13.78Z"
      />
      <path data-part="across" data-fill="ink" opacity="0" d="M9.52 12H14.48" />
      <path data-part="down" data-fill="ink" opacity="0" d="M12 9.52V14.48" />
    </AnimatedIcon>
  );
}
