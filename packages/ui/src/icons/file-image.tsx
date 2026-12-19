import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File image. */
export function FileImageIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-image">
      <g data-part="page">
        <path
          data-fill="solid"
          d="M4.37 8.36C4.37 4.05 5.61 2.81 9.92 2.81H13.27C14.25 2.81 14.68 3.03 15.38 3.73L18.71 7.06C19.41 7.76 19.63 8.19 19.63 9.17V15.64C19.63 19.95 18.39 21.19 14.08 21.19H9.92C5.61 21.19 4.37 19.95 4.37 15.64Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M12.36 2.38V5.96C12.36 9.13 13.31 10.08 16.48 10.08H20.06" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M12.36 1.78V2.54M19.89 10.08H20.66" />
      </g>
      <path
        data-part="landscape"
        data-fill="cutout"
        d="M8 16.68 9.09 15.25C9.61 14.56 10.19 14.53 10.83 15.21L10.98 15.37Q11.23 15.65 11.5 15.26L12.52 13.91C13.31 12.88 14.04 12.89 14.78 14.15L16.04 16.68"
      />
      <circle data-part="daylight" data-fill="hole" cx="8.25" cy="9.75" r="1.36" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}
