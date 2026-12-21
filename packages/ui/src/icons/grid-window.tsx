import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Grid window. */
export function GridWindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="grid-window">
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
