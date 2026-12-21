import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cutlery. */
export function CutleryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cutlery">
      <g data-part="spoon">
        <path
          data-fill="solid"
          d="M3.47 3.79C4.82 2.43 7.39 3.3 8.92 4.83C10.47 6.38 10.42 7.74 8.92 9.24C7.42 10.74 6.06 10.79 4.51 9.24C2.98 7.71 2.11 5.14 3.47 3.79Z"
        />
        <path
          stroke="none"
          data-fill="always"
          d="M14.28 15.74C15.97 17.43 16.89 18.99 18.43 20.54C19.66 21.76 21.44 19.98 20.22 18.75C18.67 17.21 17.11 16.29 15.42 14.6C14.62 13.8 13.48 14.94 14.28 15.74Z"
        />
      </g>
      <g data-part="fork">
        <path
          stroke="none"
          data-fill="solid"
          d="M15.15 4.95C12.98 7.47 16.85 11.34 19.37 9.17L19.06 8.86C18.26 9.56 17.11 8.41 17.86 7.66L16.66 6.46C15.91 7.21 14.76 6.06 15.46 5.26Z"
        />
        <path d="M16.82 2.55L15.15 4.42C13.59 6.2 13.29 7.62 14.99 9.33C16.7 11.03 18.12 10.73 19.9 9.17L21.77 7.5M19.59 4.73L14.99 9.33" />
        <path
          stroke="none"
          data-fill="always"
          d="M14.39 8.73L8.71 14.41C6.86 16.26 5.33 17.21 3.78 18.75C2.56 19.98 4.34 21.76 5.57 20.54C7.11 18.99 8.06 17.46 9.91 15.61L15.59 9.93Z"
        />
      </g>
    </AnimatedIcon>
  );
}
