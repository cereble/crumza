import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pen tool. */
export function PenToolIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen-tool">
      <path data-part="segment" opacity="0" strokeLinecap="butt" d="M3.08 5.5V18.05" />
      <path
        data-part="anchor"
        opacity="0"
        data-fill="solid"
        d="M3.53 2.08H4.07Q5.52 2.08 5.52 3.53V4.07Q5.52 5.52 4.07 5.52H3.53Q2.08 5.52 2.08 4.07V3.53Q2.08 2.08 3.53 2.08Z"
      />
      <g data-part="point">
        <path
          data-fill="solid"
          d="M3.8 3.8C7.57 4.47 10.81 4.8 14.09 5.49C15.89 5.86 16.6 6.62 17.14 8.49L17.83 10.86L19.05 12.08C20.68 13.71 20.68 14.63 19.05 16.26L16.26 19.05C14.63 20.68 13.71 20.68 12.08 19.05L10.86 17.83L8.49 17.14C6.62 16.6 5.86 15.89 5.49 14.09C4.8 10.81 4.47 7.57 3.8 3.8Z"
        />
        <path d="M10.86 17.83L17.83 10.86" />
        <path data-fill="cutout" stroke="none" d="M9.15 19.54L19.54 9.15" />
        <path d="M3.8 3.8L5.16 5.16" />
        <path data-fill="cutout" d="M5.16 5.16L8.57 8.57" />
        <circle data-fill="hole" cx="10" cy="10" r="2.02" />
      </g>
    </AnimatedIcon>
  );
}
