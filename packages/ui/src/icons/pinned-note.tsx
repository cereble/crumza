import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pinned note. */
export function PinnedNoteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pinned-note">
      <g data-part="note">
        <path
          data-fill="solid"
          d="M8.43 6.92H15.57C19.42 6.92 20.71 8.21 20.71 12.06V13.47C20.71 15.38 20.34 16.27 18.99 17.62L17.59 19.02C16.18 20.43 15.25 20.82 13.26 20.82H8.43C4.58 20.82 3.29 19.53 3.29 15.68V12.06C3.29 8.21 4.58 6.92 8.43 6.92Z"
        />
        <path data-fill="cutout" d="M20.64 14.87H17.35C15.36 14.87 14.73 15.5 14.73 17.49V20.77" />
        <path data-fill="cutout" d="M7.34 16.16H10.87" />
      </g>
      <g data-part="pin">
        <path
          stroke="none"
          data-fill="paper"
          d="M13.78 2.93C18.73 4.08 19.02 4.52 18.58 6.42C18.24 7.92 17.44 8.95 16.02 9.62C15.2 10 14.96 10.44 14.76 11.3C14.37 12.97 13.09 13.67 11.39 13.28C9.7 12.89 8.86 11.7 9.24 10.02C9.44 9.17 9.41 8.67 8.85 7.96C7.86 6.74 7.6 5.47 7.94 3.97C8.38 2.07 8.84 1.79 13.78 2.93Z"
        />
        <path d="M12.74 7.45L12 10.66" />
        <path
          data-fill="solid"
          d="M13.78 2.93C15.43 3.31 15.9 4.07 15.52 5.72C15.14 7.37 14.39 7.84 12.74 7.45C11.09 7.07 10.62 6.32 11 4.67C11.38 3.02 12.13 2.55 13.78 2.93Z"
        />
      </g>
    </AnimatedIcon>
  );
}
