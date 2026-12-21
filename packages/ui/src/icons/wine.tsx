import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wine. */
export function WineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine">
      <g data-part="orbit">
        <g data-part="rise">
          <g data-part="glass">
            <path
              data-fill="solid"
              d="M9.09 3.22H14.91C16.35 3.22 16.78 3.46 17.17 4.56C17.82 6.4 18.26 7.85 18.26 8.81C18.26 12.2 15.97 14.87 12 14.87C8.03 14.87 5.74 12.2 5.74 8.81C5.74 7.85 6.18 6.4 6.83 4.56C7.22 3.46 7.65 3.22 9.09 3.22Z"
            />
            <path d="M12 14.87V20.52M8.73 20.77Q12 20.27 15.27 20.77" />
            <g data-part="swirl">
              <path data-fill="cutout" pathLength="1" d="M6.28 8.16C9.89 5.06 13.84 10.59 17.72 8.02" />
              <path data-part="gleam" data-fill="cutout" d="M9.31 10.53Q9.67 11.42 10.58 11.62" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
