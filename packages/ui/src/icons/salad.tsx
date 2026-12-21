import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Salad. */
export function SaladIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad">
      <g data-part="lettuce">
        <path
          data-fill="solid"
          d="M8.81 16.47C5.17 15.89 3.29 12.89 3.29 9.22C3.29 7.86 3.92 6.95 5.19 6.8C5.98 6.707 6.02 6.62 6.36 5.99C6.819 5.14 7.49 4.79 8.43 4.79C10.54 4.79 11.19 6.83 11.19 9.73C11.19 13.6 10.61 16.757 8.81 16.47Z"
        />
        <path data-fill="cutout" d="M6.78 9.44C7.68 10.67 7.91 12.91 8.17 15.98" />
      </g>
      <g data-part="tomato">
        <path d="M15.9 6.96C16.84 7.23 17.25 7.68 17.44 8.919C17.63 7.68 18.36 6.83 19.31 6.54" />
        <path
          data-fill="solid"
          d="M17.44 8.919C17.985 8.919 18.258 8.51 18.925 8.51C19.955 8.51 20.47 9.59 20.47 11.05C20.47 13.124 19.47 14.35 17.44 14.35C15.41 14.35 14.41 13.124 14.41 11.05C14.41 9.59 14.925 8.51 15.955 8.51C16.622 8.51 16.895 8.919 17.44 8.919Z"
        />
      </g>
      <g data-part="bowl">
        <path data-fill="hole" stroke="none" d="M1.78 11.53H22.22V14.23H1.78Z" />
        <path
          data-fill="surface"
          d="M3.9 14.08C3.01 14.08 2.62 14.59 2.79 15.53C3.538 19.666 6.97 20.95 12 20.95C17.03 20.95 20.462 19.666 21.21 15.53C21.38 14.59 20.99 14.08 20.1 14.08Z"
        />
      </g>
    </AnimatedIcon>
  );
}
