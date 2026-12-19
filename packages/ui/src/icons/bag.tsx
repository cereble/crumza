import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bag. */
export function BagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bag">
      <path data-part="handle" d="M8.45 7.8V6.95C8.45 4.56 9.62 3.75 12 3.75C14.38 3.75 15.55 4.56 15.55 6.95V7.8" />
      <g data-part="body">
        <path d="M8.45 6.98V7.45M15.55 6.98V7.45" />
        <path
          data-fill="solid"
          d="M9.15 7.8H14.85C18 7.8 18.92 8.61 19.39 11.76L20.15 16.8C20.63 19.98 19.45 21.25 15.62 21.25H8.38C4.55 21.25 3.37 19.98 3.85 16.8L4.61 11.76C5.08 8.61 6 7.8 9.15 7.8Z"
        />
        <path data-fill="cutout" d="M8.45 11.15C8.45 14.07 9.58 15.35 12 15.35C14.42 15.35 15.55 14.07 15.55 11.15" />
      </g>
    </AnimatedIcon>
  );
}
