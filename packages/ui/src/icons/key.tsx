import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Key. */
export function KeyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="key">
      <g data-part="blade">
        <path
          data-fill="solid"
          d="M14.85 3.76C18.49 3.76 20.24 5.51 20.24 9.15S18.49 14.54 14.85 14.54C13.42 14.54 13.05 14.1 12.14 14.1H11.53Q11.06 14.1 11.06 14.57V16.28Q11.06 17.23 10.11 17.23H8.09Q7.58 17.23 7.58 17.74V19.46Q7.58 20.4 6.64 20.4H4.95Q3.6 20.4 3.6 19.05V16.94Q3.6 16 4.27 15.33L9.02 10.58C9.49 10.11 9.46 9.96 9.46 9.15C9.46 5.51 11.21 3.76 14.85 3.76Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M15.35 6.81a1.84 1.84 0 1 1 0 3.68a1.84 1.84 0 1 1 0-3.68Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Key ring. */
export function KeyIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="key-2">
      <g data-part="ring">
        <path d="M6.75 8.7a5.3 5.3 0 1 1 10.3 0C16 12.85 7.8 12.85 6.75 8.7Z" />
      </g>
      <g data-part="tag">
        <path
          data-fill="surface"
          d="M4.49 9.42C4.77 7.67 5.49 7.15 7.08 7.4C8.81 7.67 9.26 8.42 9 10.13L7.75 18.06Q7.61 18.9 6.93 18.4L5.36 17.22L3.52 17.85Q2.72 18.12 2.85 17.27Z"
        />
      </g>
      <g data-part="key">
        <path data-fill="ink" d="M17.13 14.1L17.65 19.95Q17.75 21.05 18.85 20.95L20.1 20.84M17.4 17.15L20.27 16.9" />
        <circle data-fill="surface" cx="16.82" cy="10.7" r="3.4" />
        <circle data-fill="hole" cx="16.82" cy="10.7" r="1.52" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}
