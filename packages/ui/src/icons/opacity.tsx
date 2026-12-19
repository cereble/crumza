import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Opacity. */
export function OpacityIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="opacity">
      <path
        data-part="vessel"
        data-fill="solid"
        d="M10.47 3.37C11.5441 2.37 12.4559 2.37 13.53 3.37C15.4 5.13 17.405 7.7041 18.6559 9.9606A7.61 7.61 0 1 1 5.3441 9.9606C6.595 7.7041 8.6 5.13 10.47 3.37Z"
      />
      <g data-part="tide">
        <path
          fill="currentColor"
          stroke="none"
          d="M4.39 13.65C9.6409 8.958 14.3591 18.342 19.61 13.65A7.61 7.61 0 0 1 4.39 13.65Z"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.3256 15.6927C4.9375 14.4246 4.9983 13.3564 6.3682 12.7041C10.0212 10.9645 13.7396 16.2267 17.4905 14.6829C18.5016 14.2665 19.0625 14.4246 18.6744 15.6927A6.98 6.98 0 0 1 5.3256 15.6927Z"
        />
      </g>
      <path
        data-part="swell"
        opacity=".36"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        d="M18.5692 15.6605C18.9512 14.4124 18.8914 13.3611 17.5431 12.719C13.9476 11.0069 10.2879 16.1861 6.596 14.6666C5.6008 14.2567 5.0488 14.4124 5.4308 15.6605A6.87 6.87 0 0 0 18.5692 15.6605Z"
      />
    </AnimatedIcon>
  );
}
