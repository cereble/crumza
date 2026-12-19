import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Table. */
export function TableIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="table">
      <path
        data-fill="solid"
        d="M6.19 2.35H17.81C20.69 2.35 21.65 3.31 21.65 6.19V17.81C21.65 20.69 20.69 21.65 17.81 21.65H6.19C3.31 21.65 2.35 20.69 2.35 17.81V6.19C2.35 3.31 3.31 2.35 6.19 2.35Z"
      />
      <g data-part="heading" data-fill="ink">
        <path data-fill="cutout" strokeLinecap="butt" d="M2.35 8.48H21.65" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M1.29 8.48H2.83M21.17 8.48H22.71" />
      </g>
      <g data-part="rule" data-fill="ink">
        <path data-fill="cutout" strokeLinecap="butt" d="M2.35 15.52H21.65" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M1.29 15.52H2.83M21.17 15.52H22.71" />
      </g>
      <g data-part="split" data-fill="ink">
        <path data-fill="cutout" strokeLinecap="butt" d="M8.45 8.48V21.65" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M8.45 21.17V22.71" />
      </g>
      <path
        data-part="check"
        data-fill="cutout"
        opacity="0"
        d="M6.24 11.68L7.59 13C8.06 13.47 8.42 13.47 8.91 12.99L11.44 10.52"
      />
    </AnimatedIcon>
  );
}
