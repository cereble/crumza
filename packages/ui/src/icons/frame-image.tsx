import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Frame image. */
export function FrameImageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frame-image">
      <g data-part="print">
        <path
          data-fill="solid"
          d="M9.73 6.49H14.27C16.82 6.49 17.62 7.28 17.62 9.91V14.09C17.62 16.72 16.82 17.51 14.27 17.51H9.73C7.18 17.51 6.38 16.72 6.38 14.09V9.91C6.38 7.28 7.18 6.49 9.73 6.49Z"
        />
        <path
          data-fill="cutout"
          d="M6.39 14.42C7.01 14.42 7.32 14.07 7.91 13.39L9.08 12.05C10.01 10.98 10.55 10.98 11.48 12.05L12.8 13.56C13.55 14.41 14 14.48 14.84 13.87C15.61 13.32 16 13.21 16.82 13.86Q17.21 14.17 17.62 14.17"
        />
        <path stroke="none" data-fill="cutout" strokeLinecap="butt" d="M5.27 14.42H6.47M17.54 14.17H18.72" />
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="14.18" cy="9.84" r="1.32" />
      </g>
      <path data-part="nw" d="M7.2 2.98H5.46C3.57 2.98 2.98 3.57 2.98 5.46V7.2" />
      <path data-part="ne" d="M16.8 2.98H18.54C20.43 2.98 21.02 3.57 21.02 5.46V7.2" />
      <path data-part="se" d="M16.8 21.02H18.54C20.43 21.02 21.02 20.43 21.02 18.54V16.8" />
      <path data-part="sw" d="M7.2 21.02H5.46C3.57 21.02 2.98 20.43 2.98 18.54V16.8" />
    </AnimatedIcon>
  );
}
