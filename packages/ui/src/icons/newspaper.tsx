import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Newspaper. */
export function NewspaperIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="newspaper">
      <g data-part="edition">
        <path
          data-fill="solid"
          d="M2.8 8.4C2.8 4.55 3.98 3.35 7.86 3.35H11.94C15.6 3.35 16.8 4.5 16.8 8H18.4C20.64 8 21.25 8.81 21.25 11.2V18C21.25 19.8 20.53 20.65 18.84 20.65H8.02C4 20.65 2.8 19.45 2.8 15.44Z"
        />
        <path d="M16.8 8V18C16.8 19.8 17.49 20.65 18.84 20.65" />
        <path
          data-fill="hole"
          stroke="none"
          d="M15.95 9.62A.85 .85 0 0 1 17.65 9.62V17.2Q17.65 17.75 17.96 18.18A.85 .85 0 0 1 16.57 19.15Q15.95 18.28 15.95 17.2Z"
        />
        <path data-part="headline" data-fill="cutout" d="M6.38 7.55H13.22" />
        <path
          data-part="photo"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M7.13 11.11H7.91C9.212 11.11 9.59 11.488 9.59 12.79V14.93C9.59 16.232 9.212 16.61 7.91 16.61H7.13C5.828 16.61 5.45 16.232 5.45 14.93V12.79C5.45 11.488 5.828 11.11 7.13 11.11Z"
        />
        <path data-part="lead" data-fill="cutout" d="M12.03 12H13.44" />
        <path data-part="byline" data-fill="cutout" d="M12.03 15.72H12.96" />
      </g>
    </AnimatedIcon>
  );
}
