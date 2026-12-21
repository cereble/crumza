import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Movie. */
export function MovieIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="movie">
      <g data-part="slate">
        <path
          data-fill="solid"
          d="M3.08 12.2q0-1.41 1.52-1.41h14.8q1.52 0 1.52 1.41v4.34c0 3.67-1.52 4.51-4.8 4.51H7.88c-3.28 0-4.8-.84-4.8-4.51Z"
        />
        <g data-part="clapper">
          <path
            data-fill="solid"
            d="M4.231 6.633 16.662 3.186Q19.254 2.467 19.778 4.356Q20.301 6.244 17.709 6.963L5.278 10.411Q3.11 11.012 2.586 9.123Q2.063 7.234 4.231 6.633Z"
          />
          <path data-fill="cutout" d="M6.797 6.793 8.957 8.519M12.627 5.176 14.787 6.902" />
        </g>
        <path
          data-part="play"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M9.84 14.23c0-1.34.7-1.77 1.96-1.08l2.91 1.62c1.23.7 1.23 1.61 0 2.31l-2.91 1.62c-1.26.69-1.96.26-1.96-1.08Z"
        />
        <path
          data-part="next"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M9.84 14.23c0-1.34.7-1.77 1.96-1.08l2.91 1.62c1.23.7 1.23 1.61 0 2.31l-2.91 1.62c-1.26.69-1.96.26-1.96-1.08Z"
        />
      </g>
    </AnimatedIcon>
  );
}
