import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Baggage belt. */
export function BaggageBeltIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="baggage-belt">
      <path d="M5.16 15.47H18.84C20.83 15.47 21.6 16.41 21.6 18.49S20.83 21.51 18.84 21.51H5.16C3.17 21.51 2.4 20.57 2.4 18.49S3.17 15.47 5.16 15.47Z" />
      <g data-part="travel">
        <path data-fill="always" d="M7.78 18.49H7.79M12 18.49H12.01M16.21 18.49H16.22" />
        <g data-part="tip">
          <g data-part="return">
            <g data-part="handle">
              <path d="M9.59 6.88V5.04C9.59 3.67 10.06 3.14 11.48 3.14H12.52C13.94 3.14 14.41 3.67 14.41 5.04V6.88" />
            </g>
            <path
              data-fill="surface"
              d="M9.12 6.88H14.88C17.03 6.88 17.86 7.72 17.86 9.87V13.09A2.38 2.38 0 0 1 15.48 15.47H8.52A2.38 2.38 0 0 1 6.14 13.09V9.87C6.14 7.72 6.97 6.88 9.12 6.88Z"
            />
            <path data-fill="cutout" d="M6.14 10.87C9.26 11.56 14.74 11.56 17.86 10.87M12 10.44V12.22" />
            <path
              stroke="none"
              data-fill="hole"
              d="M4.82 9.24H5.29Q5.29 9.83 6.14 10.02C9.26 10.71 14.74 10.71 17.86 10.02Q18.71 9.83 18.71 9.24H19.18V12.31H18.71Q18.71 11.91 17.86 11.72C14.74 12.41 9.26 12.41 6.14 11.72Q5.29 11.91 5.29 12.31H4.82Z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
