import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Home heart. */
export function HomeHeartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home-heart">
      <g data-part="walls" data-fill="solid">
        <path d="M3.25 11.9V16.3C3.25 19.86 4.32 20.96 7.89 20.96H16.11C19.68 20.96 20.75 19.86 20.75 16.3V11.9" />
        <path stroke="none" d="M3.25 11.05L12 6.6C15 6.6 16 11.05 19.5 11.05H20.75V13H3.25Z" />
      </g>
      <g data-part="roof" data-fill="solid">
        <path d="M3.25 11.9C3.25 10.67 3.92 9.61 5.11 8.72L9.4 5.48C11.21 4.11 12.79 4.11 14.6 5.48L18.89 8.72C20.08 9.61 20.75 10.67 20.75 11.9" />
        <path stroke="none" d="M3.25 12.75H20.75V11H3.25Z" />
      </g>
      <g data-part="heart">
        <path
          data-fill="hole"
          stroke="none"
          d="M12 8.6C15 6.67 17.94 9 17.94 12.05C17.94 14.91 15.68 17.12 13.57 18.52Q12 19.57 10.43 18.52C8.32 17.12 6.06 14.91 6.06 12.05C6.06 9 9 6.67 12 8.6Z"
        />
        <path
          data-fill="solid"
          d="M12 11.6C13.05 9.83 14.62 9.82 15.33 11.21C16.26 13.04 14.63 14.91 12.79 16.16Q12 16.7 11.21 16.16C9.37 14.91 7.74 13.04 8.67 11.21C9.38 9.82 10.95 9.83 12 11.6Z"
        />
      </g>
    </AnimatedIcon>
  );
}
