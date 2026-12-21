import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clipboard. */
export function ClipboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard">
      <path
        data-part="board"
        data-fill="solid"
        d="M9.13 4.88H14.87C18.85 4.88 20.05 6.07 20.05 10.06V16.11C20.05 20.1 18.85 21.29 14.87 21.29H9.13C5.15 21.29 3.95 20.1 3.95 16.11V10.06C3.95 6.07 5.15 4.88 9.13 4.88Z"
      />
      <path data-part="long" data-fill="cutout" d="M8.4 11.87H15.6" />
      <path data-part="short" data-fill="cutout" d="M8.36 16.51H12.18" />
      <g data-part="clip">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M8.31 5.97C8.24 5.76 8.21 5.31 8.21 4.85C8.21 3.14 8.76 2.58 10.53 2.58H13.47C15.24 2.58 15.79 3.14 15.79 4.85C15.79 5.31 15.76 5.76 15.69 5.97"
        />
        <path data-fill="cutout" d="M8.31 5.97C8.6 6.84 9.15 7.1 10.53 7.1H13.47C14.85 7.1 15.4 6.84 15.69 5.97" />
      </g>
    </AnimatedIcon>
  );
}
