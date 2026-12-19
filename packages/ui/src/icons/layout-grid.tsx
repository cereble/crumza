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

/** Mosaic. */
export function LayoutGridIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-grid-2">
      <path
        data-part="east"
        data-fill="solid"
        d="M17 3.5H18C19.938 3.5 20.5 4.062 20.5 6V7C20.5 8.938 19.938 9.5 18 9.5H17C15.062 9.5 14.5 8.938 14.5 7V6C14.5 4.062 15.062 3.5 17 3.5Z"
      />
      <path
        data-part="north"
        data-fill="solid"
        d="M6 3.5H7C8.938 3.5 9.5 4.062 9.5 6V7C9.5 8.938 8.938 9.5 7 9.5H6C4.062 9.5 3.5 8.938 3.5 7V6C3.5 4.062 4.062 3.5 6 3.5Z"
      />
      <path
        data-part="west"
        data-fill="solid"
        d="M6 14.5H7C8.938 14.5 9.5 15.062 9.5 17V18C9.5 19.938 8.938 20.5 7 20.5H6C4.062 20.5 3.5 19.938 3.5 18V17C3.5 15.062 4.062 14.5 6 14.5Z"
      />
      <circle data-part="guide" cx="17.5" cy="17.5" r="1.2" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}

/** Grid window. */
export function LayoutGridIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-grid-3">
      <path
        data-fill="solid"
        d="M8.32 3H15.68C19.803 3 21 4.197 21 8.32V15.68C21 19.803 19.803 21 15.68 21H8.32C4.197 21 3 19.803 3 15.68V8.32C3 4.197 4.197 3 8.32 3Z"
      />
      <path data-part="column" d="M10 3.5V20.5" />
      <path data-part="row" d="M3.5 11H20.5" />
      <path
        data-part="column-slot"
        data-fill="hole"
        stroke="none"
        d="M9.15 4.7A.85 .85 0 0 1 10.85 4.7V19.3A.85 .85 0 0 1 9.15 19.3Z"
      />
      <path
        data-part="row-slot"
        data-fill="hole"
        stroke="none"
        d="M4.7 10.15H19.3A.85 .85 0 0 1 19.3 11.85H4.7A.85 .85 0 0 1 4.7 10.15Z"
      />
      <path data-part="title" data-fill="cutout" opacity="0" d="M6.52 7.52h4.8" />
      <path data-part="detail" data-fill="cutout" opacity="0" d="M6.52 10.76h2.64" />
    </AnimatedIcon>
  );
}
