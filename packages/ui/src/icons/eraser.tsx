import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eraser. */
export function EraserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eraser">
      <path data-part="mark" d="M8.25 20.6H18.5" />
      <g data-part="block">
        <path
          data-fill="solid"
          d="M6.977 20.073L4.59 17.686C2.61 15.706 2.61 14.43 4.59 12.45L12.3 4.74C14.28 2.76 15.56 2.76 17.54 4.74L19.53 6.73C21.51 8.71 21.51 9.99 19.53 11.97L11.428 20.073A1.8 1.8 0 0 1 10.155 20.6H8.25A1.8 1.8 0 0 1 6.977 20.073Z"
        />
        <path d="M8.61 8.43L15.84 15.66" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M7.94 7.76L16.51 16.33" />
      </g>
      <path data-part="shaving" opacity="0" d="M11.66 20.33q.97.65 1.94 0" />
    </AnimatedIcon>
  );
}
