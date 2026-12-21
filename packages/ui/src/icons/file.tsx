import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File. */
export function FileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file">
      <g data-part="sheet">
        <path
          data-fill="solid"
          d="M4.37 8.36C4.37 4.05 5.61 2.81 9.92 2.81H13.27C14.25 2.81 14.68 3.03 15.38 3.73L18.71 7.06C19.41 7.76 19.63 8.19 19.63 9.17V15.64C19.63 19.95 18.39 21.19 14.08 21.19H9.92C5.61 21.19 4.37 19.95 4.37 15.64Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M12.36 2.38V5.96C12.36 9.13 13.31 10.08 16.48 10.08H20.06" />
        <g data-part="heading" opacity="0">
          <path data-fill="cutout" pathLength="1" d="M7.82 7.43H9.52" />
        </g>
        <g data-part="line" opacity="0">
          <path data-fill="cutout" pathLength="1" d="M7.82 12.78H16.18" />
        </g>
        <g data-part="signature" opacity="0">
          <path
            data-fill="cutout"
            pathLength="1"
            d="M7.82 17.89C8.88 16.71 9.99 15.57 10.54 15.57C11.78 15.57 10.06 18.11 11.43 18.11C12.52 18.11 13.06 16.49 13.73 16.49C14.45 16.49 14.1 18.01 16.18 17.25"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
