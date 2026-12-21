import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pen nib. */
export function PenNibIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen-nib">
      <g data-part="ink" opacity="0">
        <path d="M7.45 21H8.7" />
        <path data-part="start" d="M8.5 21H10.5" />
        <path data-part="middle" d="M10.2 21H13.5" />
        <path data-part="end" d="M13.2 21H16.5" />
      </g>
      <g data-part="nib">
        <path
          data-fill="solid"
          d="M12 3.15C14.78 3.15 15.82 3.31 16.09 5.12Q16.24 6.14 17.03 7.37L18.11 9.07C18.96 10.41 18.94 11.19 18 12.41C16.38 14.52 14.74 16.63 13.1 18.36Q12.5 19 12 19Q11.5 19 10.9 18.36C9.26 16.63 7.62 14.52 6 12.41C5.06 11.19 5.04 10.41 5.89 9.07L6.97 7.37Q7.76 6.14 7.91 5.12C8.18 3.31 9.22 3.15 12 3.15Z"
        />
        <path data-fill="cutout" d="M8.12 6.4Q12 6.27 15.88 6.4M12 12.86V17.41" />
        <circle data-fill="hole" cx="12" cy="11.22" r="1.62" />
      </g>
    </AnimatedIcon>
  );
}
