import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Notepad. */
export function NotepadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="notepad">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M9 4.5H15C18.9 4.5 20.25 5.85 20.25 9.75V16C20.25 19.9 18.9 21.25 15 21.25H9C5.1 21.25 3.75 19.9 3.75 16V9.75C3.75 5.85 5.1 4.5 9 4.5Z"
        />
        <path d="M8 2.35V6.8M12 2.35V6.8M16 2.35V6.8" />
        <path data-fill="cutout" d="M8 5.9V6.8M12 5.9V6.8M16 5.9V6.8" />
        <path data-part="down" data-fill="cutout" d="M7.6 15.4H11.45" />
        <path data-part="up" data-fill="cutout" d="M7.6 11.4H16.4" />
      </g>
    </AnimatedIcon>
  );
}
