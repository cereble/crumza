import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heart. */
export function HeartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart">
      <g data-part="beat">
        <g data-part="heart">
          <path
            data-fill="solid"
            d="M12 20.68C10.89 20.68 7.32 18.03 5.05 15.19C3.38 13.1 2.66 11.44 2.66 9.07C2.66 5.81 4.56 3.74 7.69 3.74C9.37 3.74 10.65 4.43 11.58 5.82C11.86 6.24 12.14 6.24 12.42 5.82C13.35 4.43 14.63 3.74 16.31 3.74C19.44 3.74 21.34 5.81 21.34 9.07C21.34 11.44 20.62 13.1 18.95 15.19C16.68 18.03 13.11 20.68 12 20.68Z"
          />
        </g>
      </g>
      <g data-part="first" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M3.6 5.51C3.04 5.51 .71 3.68 .71 2.19C.71 .55 2.65 .03 3.6 1.45C4.55 .03 6.49 .55 6.49 2.19C6.49 3.68 4.16 5.51 3.6 5.51Z"
        />
      </g>
      <g data-part="second" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M20.4 5.51C19.84 5.51 17.51 3.68 17.51 2.19C17.51 .55 19.45 .03 20.4 1.45C21.35 .03 23.29 .55 23.29 2.19C23.29 3.68 20.96 5.51 20.4 5.51Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Heart pulse. */
export function HeartIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-2">
      <g data-part="heart">
        <path
          data-fill="solid"
          d="M12 20.82C10.78 20.82 7.02 18.03 4.92 15.19C3.33 13.04 2.54 11.42 2.54 8.98C2.54 5.71 4.49 3.62 7.57 3.62C9.37 3.62 10.65 4.33 11.58 5.72C11.86 6.14 12.14 6.14 12.42 5.72C13.35 4.33 14.63 3.62 16.43 3.62C19.51 3.62 21.46 5.71 21.46 8.98C21.46 11.42 20.67 13.04 19.08 15.19C16.98 18.03 13.22 20.82 12 20.82Z"
        />
        <g data-part="pulse">
          <path
            data-fill="cutout"
            d="M6.86 11.5H8.77Q9.15 11.5 9.38 10.97L10.2 9.18Q10.64 8.2 10.98 9.34L12.58 14.4Q12.91 15.4 13.33 14.4L14.38 12Q14.59 11.5 15.15 11.5H17.14"
          />
        </g>
      </g>
      <path data-part="left" opacity="0" d="M4.57 16.12Q5.7 18.11 7.72 19.29" />
      <path data-part="right" opacity="0" d="M19.43 16.12Q18.3 18.11 16.28 19.29" />
    </AnimatedIcon>
  );
}

/** Double heart. */
export function HeartIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-3">
      <g data-part="exchange">
        <g data-part="lead">
          <path
            data-fill="solid"
            d="M8.48 19.99C7.62 19.99 5.8 18.2 4.7 16.69C3.77 15.4 3.44 14.3 3.44 13.17C3.44 11.73 4.44 10.81 5.64 10.81C6.92 10.81 7.47 11.36 8.1 12.42Q8.48 13.06 8.86 12.42C9.49 11.36 10.04 10.81 11.32 10.81C12.52 10.81 13.52 11.73 13.52 13.17C13.52 14.3 13.19 15.4 12.26 16.69C11.16 18.2 9.34 19.99 8.48 19.99Z"
          />
        </g>
        <g data-part="follow">
          <path
            data-fill="solid"
            d="M16.83 10.41C16.27 10.41 15.06 9.21 14.34 8.19C13.73 7.33 13.51 6.59 13.51 5.83C13.51 4.87 14.17 4.25 14.96 4.25C15.8 4.25 16.17 4.93 16.58 5.64Q16.83 6.07 17.08 5.64C17.49 4.93 17.86 4.25 18.7 4.25C19.49 4.25 20.15 4.87 20.15 5.83C20.15 6.59 19.93 7.33 19.32 8.19C18.6 9.21 17.39 10.41 16.83 10.41Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
