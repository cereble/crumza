import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Key ring. */
export function KeyRingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="key-ring">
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
