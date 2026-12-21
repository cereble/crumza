import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud rain. */
export function CloudRainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain">
      <path
        data-part="cloud"
        data-fill="solid"
        d="M7.37 12.79C4.34 12.79 2.9 11.56 2.9 9.24C2.9 6.99 4.37 5.65 6.7 5.65C7.63 5.65 7.67 5.82 8.12 5.08C9.04 3.57 10.55 2.87 12.75 2.87C15.43 2.87 17.17 4.03 17.77 6.15C17.88 6.54 18.05 6.66 18.44 6.72C20.08 6.99 21.1 7.94 21.1 9.74C21.1 11.8 19.75 12.79 16.96 12.79Z"
      />
      <path data-part="drizzle" data-fill="ink" pathLength="1" d="M7.52 16.32Q6.93 18.15 5.69 19.68" />
      <path data-part="shower" data-fill="ink" pathLength="1" d="M13.17 16.15Q12.15 19.13 10.38 21.29" />
      <path data-part="rain" data-fill="ink" pathLength="1" d="M18.82 16.32Q18.23 18.15 16.99 19.68" />
      <path
        data-part="gust"
        data-fill="ink"
        pathLength="1"
        opacity="0"
        d="M21.44 15.83C16.5 15.83 14.67 15.42 9.09 15.42C5.62 15.42 4 16.55 4 18.44C4 20.41 5.26 21.42 7.46 21.42C9.42 21.42 10.36 20.57 10.36 19.49"
      />
      <path data-part="wake" data-fill="ink" pathLength="1" opacity="0" d="M20.91 20.11Q17.69 20.11 14.42 19.62" />
    </AnimatedIcon>
  );
}
