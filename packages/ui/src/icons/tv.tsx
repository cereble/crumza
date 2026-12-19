import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** TV. */
export function TvIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tv">
      <g data-part="cabinet">
        <path data-fill="ink" d="M6.97 18.95Q6.43 20.01 5.6 21.23M17.03 18.95Q17.57 20.01 18.4 21.23" />
        <g data-part="left">
          <path data-fill="ink" d="M12 6.42Q9.993 4.835 7.54 3.25" />
        </g>
        <g data-part="right">
          <path data-fill="ink" d="M12 6.42Q14.007 4.835 16.46 3.25" />
        </g>
        <path
          data-fill="solid"
          d="M7.35 6.76H16.65C19.777 6.76 21.13 8.113 21.13 11.24V14.31C21.13 17.437 19.777 18.79 16.65 18.79H7.35C4.223 18.79 2.87 17.437 2.87 14.31V11.24C2.87 8.113 4.223 6.76 7.35 6.76Z"
        />
        <path data-fill="cutout" d="M17.23 10.92v.31M17.23 14.29v.31" />
        <g data-part="play" opacity="0">
          <path
            data-fill="always"
            stroke="none"
            d="M8.04 11.06C8.04 10.02 8.52 9.72 9.47 10.2L12.46 11.82C13.45 12.38 13.45 12.99 12.46 13.55L9.47 15.17C8.52 15.67 8.04 15.36 8.04 14.32Z"
          />
          <path
            data-fill="hole"
            stroke="none"
            d="M8.04 11.06C8.04 10.02 8.52 9.72 9.47 10.2L12.46 11.82C13.45 12.38 13.45 12.99 12.46 13.55L9.47 15.17C8.52 15.67 8.04 15.36 8.04 14.32Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
