import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Star, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function StarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star">
      <g data-part="star">
        <path
          data-fill="solid"
          d="M11.65 4.43Q12.00 3.60 12.35 4.43L14.01 8.43Q14.35 9.26 15.25 9.34L19.57 9.68Q20.46 9.75 19.78 10.33L16.49 13.15Q15.80 13.74 16.01 14.61L17.02 18.82Q17.23 19.70 16.46 19.23L12.77 16.97Q12.00 16.50 11.23 16.97L7.54 19.23Q6.77 19.70 6.98 18.82L7.99 14.61Q8.20 13.74 7.51 13.15L4.22 10.33Q3.54 9.75 4.43 9.68L8.75 9.34Q9.65 9.26 9.99 8.43z"
        />
      </g>
      <g data-part="twinkle-1">
        <path d="M4.2 3.9000000000000004v2.6M2.9000000000000004 5.2h2.6" />
      </g>
      <g data-part="twinkle-2">
        <path d="M20.2 5.300000000000001v2.2M19.099999999999998 6.4h2.2" />
      </g>
      <g data-part="twinkle-3">
        <path d="M19.4 17.7v3.0M17.9 19.2h3.0" />
      </g>
    </AnimatedIcon>
  );
}

/** Star 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function StarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star-2">
      <g data-part="flare">
        <path d="M13.79 5.55L14.71 3.34" />
        <path d="M18.45 10.21L20.66 9.29" />
        <path d="M18.45 16.79L20.66 17.71" />
        <path d="M13.79 21.45L14.71 23.66" />
        <path d="M7.21 21.45L6.29 23.66" />
        <path d="M2.55 16.79L0.34 17.71" />
        <path d="M2.55 10.21L0.34 9.29" />
        <path d="M7.21 5.55L6.29 3.34" />
      </g>
      <g data-part="big">
        <path data-fill="solid" d="M10.5 6Q12 12 18 13.5Q12 15 10.5 21Q9 15 3 13.5Q9 12 10.5 6z" />
      </g>
      <g data-part="s1">
        <path
          data-fill="solid"
          d="M18.5 2.5Q19.1 4.9 21.5 5.5Q19.1 6.1 18.5 8.5Q17.9 6.1 15.5 5.5Q17.9 4.9 18.5 2.5z"
        />
      </g>
      <g data-part="s2">
        <path
          data-fill="solid"
          d="M19 17.4Q19.42 19.08 21.1 19.5Q19.42 19.92 19 21.6Q18.58 19.92 16.9 19.5Q18.58 19.08 19 17.4z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Star 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function StarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star-3">
      <path data-part="t1" pathLength="1" d="M8.5 15.5l-5 5" />
      <path data-part="t2" pathLength="1" d="M6.5 11.5l-3 3" />
      <path data-part="t3" pathLength="1" d="M12.5 17.5l-3 3" />
      <g data-part="flare">
        <path d="M18.97 3.35L20.26 1.57" />
        <path d="M21.73 11.85L23.82 12.53" />
        <path d="M14.5 17.1L14.5 19.3" />
        <path d="M7.27 11.85L5.18 12.53" />
        <path d="M10.03 3.35L8.74 1.57" />
      </g>
      <g data-part="star">
        <path
          data-fill="solid"
          d="M14.5 3.5L16.15 7.23L20.21 7.65L17.16 10.37L18.03 14.35L14.5 12.3L10.97 14.35L11.84 10.37L8.79 7.65L12.85 7.23z"
        />
      </g>
    </AnimatedIcon>
  );
}
