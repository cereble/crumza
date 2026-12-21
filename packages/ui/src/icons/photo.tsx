import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Photo. */
export function PhotoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="photo">
      <g data-part="frame">
        <path d="M6.75 8.1 12 3.15 17.25 8.1" />
        <rect data-fill="solid" stroke="none" x="4.28" y="7.85" width="15.44" height="12.7" rx="3.6" />
        <path
          data-fill="cutout"
          d="M4.89 18.22 6.93 16.28C7.87 15.39 8.72 15.25 9.89 16.2L10.36 16.58C11.27 17.31 11.72 17.32 12.51 16.48L14.12 14.77C15.23 13.59 15.96 13.68 17.14 14.93L19.32 17.24"
        />
        <path d="M9 7.85H15C18.45 7.85 19.72 9.12 19.72 12.57V15.83C19.72 19.28 18.45 20.55 15 20.55H9C5.55 20.55 4.28 19.28 4.28 15.83V12.57C4.28 9.12 5.55 7.85 9 7.85Z" />
        <circle data-part="sun" data-fill="hole" fill="currentColor" stroke="none" cx="8.52" cy="11.92" r="1.45" />
      </g>
      <circle fill="currentColor" stroke="none" cx="12" cy="3.15" r="1.35" />
    </AnimatedIcon>
  );
}
