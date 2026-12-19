import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** PDF file. */
export function FilePdfIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-pdf">
      <g data-part="page">
        <path
          data-fill="solid"
          strokeLinecap="butt"
          d="M4.37 12.53V8.36C4.37 4.05 5.61 2.81 9.92 2.81H14.07C14.95 2.81 15.4 2.98 16.06 3.64L18.8 6.38C19.46 7.04 19.63 7.49 19.63 8.37V12.53"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M13.16 2.38V4.83C13.16 7.85 14.07 8.76 17.09 8.76H20.06" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M13.16 1.78V2.54M19.89 8.76H20.66" />
      </g>
      <path data-fill="cutout" data-part="title" opacity="0" d="M7.52 7.49H10.04" />
      <g data-part="label">
        <path
          data-fill="solid"
          d="M1.84 15.46C1.84 12.68 2.62 11.9 5.4 11.9H18.6C21.38 11.9 22.16 12.68 22.16 15.46V18.5C22.16 21.28 21.38 22.06 18.6 22.06H5.4C2.62 22.06 1.84 21.28 1.84 18.5Z"
        />
        <path data-fill="cutout" d="M4.58 19.46V14.5H6.25C8.61 14.5 8.61 17.73 6.25 17.73H4.58" />
        <path
          data-fill="cutout"
          d="M10.72 19.46V14.5H11.92C13.56 14.5 14.12 15.35 14.12 16.98S13.56 19.46 11.92 19.46Z"
        />
        <path data-fill="cutout" d="M16.82 19.46V14.5H19.42M16.82 17.3H18.92" />
      </g>
    </AnimatedIcon>
  );
}
