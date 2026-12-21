import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clouds. */
export function CloudsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clouds">
      <g data-part="high">
        <g data-part="lift">
          <path
            data-fill="solid"
            d="M14.86 8.91C13.07 8.91 12.02 8.26 12.02 6.93C12.02 5.61 12.88 4.77 14.39 4.89C14.82 3.41 15.8 2.69 17.17 2.69C18.81 2.69 19.87 3.91 19.89 5.49C20.92 5.82 21.51 6.37 21.51 7.24C21.51 8.38 20.67 8.91 18.49 8.91Z"
          />
        </g>
      </g>
      <g data-part="low">
        <g data-part="dip">
          <path
            data-fill="solid"
            d="M6.97 20.61C4.1 20.61 2.48 19.36 2.48 17.2C2.48 15.58 3.49 14.43 5.06 14.19C5.29 11.95 6.7 10.7 8.88 10.7C11.01 10.7 12.41 11.78 12.98 13.61C15.53 13.58 16.99 14.97 16.99 17.1C16.99 19.34 15.4 20.61 12.48 20.61Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
