import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Locked files. */
export function LockedFilesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="locked-files">
      <g data-part="file">
        <g data-part="shackle">
          <path data-fill="ink" d="M7.91 9.67V7.82C7.91 4.68 9.16 3.28 12 3.28S16.09 4.68 16.09 7.82V9.67" />
        </g>
        <path
          data-fill="surface"
          d="M8.91 9.33H15.09C18.8 9.33 20.08 10.5 20.08 14.08V14.29C20.08 15.9 19.82 16.41 18.77 17.46L16.54 19.69C15.49 20.74 14.98 21 13.37 21H8.91C5.2 21 3.92 19.83 3.92 16.25V14.08C3.92 10.5 5.2 9.33 8.91 9.33Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M19.92 15.73H17.6C15.63 15.73 14.81 16.55 14.81 18.52V20.84" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M19.55 15.73H20.99M14.81 20.47V21.91" />
        <g data-part="title">
          <path data-fill="cutout" d="M7.78 13.04H14.3" />
        </g>
        <g data-part="line">
          <path data-fill="cutout" d="M7.78 17H11.28" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
