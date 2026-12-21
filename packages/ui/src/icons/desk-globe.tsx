import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Desk globe. */
export function DeskGlobeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="desk-globe">
      <path data-part="post" d="M11.27 19.1V21.8M6.87 21.8H15.67" />
      <g data-part="cradle">
        <path d="M14.211 5.466L15.076 4.026Q15.771 2.868 16.694 3.507A8.74 8.74 0 0 1 7.766 18.367Q6.769 17.852 7.464 16.694L8.329 15.254" />
        <circle data-fill="solid" cx="11.27" cy="10.36" r="5.71" />
        <path
          data-fill="cutout"
          d="M13.665 6.374C9.873 6.265 6.999 11.048 8.875 14.346C12.667 14.455 15.541 9.672 13.665 6.374ZM6.487 7.486L16.053 13.234"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M17.791 12.05Q17.357 13.026 16.268 12.371L15.676 12.016L14.801 13.473L15.392 13.829Q16.481 14.483 15.824 15.324Q17.63 14.182 17.791 12.05ZM6.716 5.396Q6.059 6.237 7.148 6.891L7.739 7.247L6.864 8.704L6.272 8.349Q5.183 7.694 4.749 8.67Q4.91 6.538 6.716 5.396Z"
        />
      </g>
    </AnimatedIcon>
  );
}
