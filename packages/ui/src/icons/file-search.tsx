import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File search. */
export function FileSearchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-search">
      <g data-part="page">
        <path
          data-fill="solid"
          d="M4.37 8.36C4.37 4.05 5.61 2.81 9.92 2.81H13.27C14.25 2.81 14.68 3.03 15.38 3.73L18.71 7.06C19.41 7.76 19.63 8.19 19.63 9.17V15.64C19.63 19.95 18.39 21.19 14.08 21.19H9.92C5.61 21.19 4.37 19.95 4.37 15.64Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M12.36 2.38V5.96C12.36 9.13 13.31 10.08 16.48 10.08H20.06" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M12.36 1.78V2.54M19.89 10.08H20.66" />
        <path data-part="first" data-fill="cutout" opacity="0" d="M7.47 6.72H9.22" />
        <path data-part="second" data-fill="cutout" opacity="0" d="M7.47 9.96H8.63" />
        <g data-part="lens">
          <circle data-fill="cutout" cx="11" cy="14.21" r="2.52" />
          <path data-fill="cutout" d="M12.782 15.992 14.5 17.71" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
