import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Location. */
export function LocationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location">
      <g data-part="origin" opacity="0">
        <circle data-fill="solid" cx="4.74" cy="20.56" r="1.49" />
      </g>
      <g data-part="trail" opacity="0">
        <path data-fill="solid" d="M8.94 21.83Q9.41 21.98 9.9 22.03" />
      </g>
      <g data-part="last" opacity="0">
        <path data-fill="solid" d="M12.82 22.09Q13.31 22.03 13.76 21.91" />
      </g>
      <g data-part="lift">
        <g data-part="marker">
          <path
            data-fill="solid"
            d="M12 3.03C16.62 3.03 19.23 5.72 19.23 10.05C19.23 13.97 16.22 17.75 13.43 20.19Q12 21.46 10.57 20.19C7.78 17.75 4.77 13.97 4.77 10.05C4.77 5.72 7.38 3.03 12 3.03Z"
          />
          <g data-part="eye">
            <path
              data-fill="hole"
              d="M12 7.25C13.77 7.25 14.74 8.22 14.74 9.99S13.77 12.73 12 12.73S9.26 11.76 9.26 9.99S10.23 7.25 12 7.25Z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
