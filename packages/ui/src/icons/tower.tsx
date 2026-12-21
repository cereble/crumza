import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tower. */
export function TowerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tower">
      <g data-part="front">
        <path
          data-fill="solid"
          d="M13.28 20.99C12.66 21.11 11.91 21.08 11.08 20.78L5.7 18.86C4.09 18.28 3.31 17.15 3.31 15.39V8.61C3.31 6.85 4.09 5.72 5.7 5.14L11.08 3.22C11.91 2.92 12.66 2.89 13.28 3.01"
        />
        <path data-fill="cutout" d="M13.55 2.99V21.01" />
        <g data-part="upper">
          <path data-fill="cutout" d="M7.14 8.84 9.72 8" />
        </g>
        <g data-part="middle">
          <path data-fill="cutout" d="M7.07 12h2.72" />
        </g>
        <g data-part="lower">
          <path data-fill="cutout" d="M7.14 15.16 9.72 16" />
        </g>
      </g>
      <g data-part="side">
        <path
          data-fill="solid"
          d="M13.82 3.06C14.21 3.19 14.78 3.37 15.11 3.54L18.67 5.5C20.07 6.21 20.65 7.09 20.65 8.63V15.37C20.65 16.91 20.07 17.79 18.67 18.5L15.11 20.46C14.78 20.63 14.21 20.81 13.82 20.94"
        />
        <path data-fill="cutout" d="M13.55 2.99V21.01" />
        <g data-part="lift">
          <path data-fill="cutout" d="M17.1 12.85V15.42" />
        </g>
      </g>
      <path stroke="none" data-fill="cutout" d="M13.55 1.15V22.85" />
    </AnimatedIcon>
  );
}
