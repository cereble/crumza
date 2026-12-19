import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crop. */
export function CropIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop">
      <path data-part="guides" opacity="0" d="M10.11 9.25V14.75M13.89 9.25V14.75" />
      <path data-part="guide-top" data-fill="ink" d="M3.85 7.25H13.57C16 7.25 16.75 8 16.75 10.43V20.15" />
      <path data-part="guide-bottom" data-fill="ink" d="M20.15 16.75H10.43C8 16.75 7.25 16 7.25 13.57V3.85" />
    </AnimatedIcon>
  );
}

/** Frame image. */
export function CropIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop-2">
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

/** Rotate crop. */
export function CropIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crop-3">
      <path data-part="lower" data-fill="ink" d="M5.2 7.84V14.52C5.2 17.17 6.11 18.04 8.89 18.04H17.37" />
      <path data-part="upper" data-fill="ink" d="M2.39 11.13H10.34C13.09 11.13 14.28 12.23 14.28 14.95V21.14" />
      <g data-part="arrow">
        <path data-fill="ink" d="M10.46 2.81C16.19 2.81 18.5 5.41 19.6 10.32" />
        <path data-fill="ink" d="M16.9 8.72L18.87 10.11Q19.75 10.73 20.22 9.84L21.47 7.66" />
      </g>
    </AnimatedIcon>
  );
}
