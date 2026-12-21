import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Magic stick. */
export function MagicStickIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="magic-stick">
      <g data-part="sweep">
        <path data-fill="ink" d="M4.19 19.81L11.92 12.08" />
        <path
          data-fill="solid"
          d="M15.6 3.64Q16.46 2.52 16.94 3.85L17.49 5.38Q17.79 6.21 18.62 6.51L20.15 7.06Q21.48 7.54 20.36 8.4L19.08 9.4Q18.38 9.94 18.35 10.82L18.3 12.44Q18.26 13.85 17.09 13.06L15.75 12.15Q15.02 11.65 14.17 11.9L12.61 12.35Q11.26 12.74 11.65 11.39L12.1 9.83Q12.35 8.98 11.85 8.25L10.94 6.91Q10.15 5.74 11.56 5.7L13.18 5.65Q14.06 5.62 14.6 4.92Z"
        />
      </g>
      <g data-part="gleam">
        <path
          d="M4.5 4.05C4.66 3.35 5.18 3.35 5.34 4.05Q5.69 5.43 7.07 5.78C7.77 5.94 7.77 6.46 7.07 6.62Q5.69 6.97 5.34 8.35C5.18 9.05 4.66 9.05 4.5 8.35Q4.15 6.97 2.77 6.62C2.07 6.46 2.07 5.94 2.77 5.78Q4.15 5.43 4.5 4.05Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
      <g data-part="flare">
        <path
          d="M17.46 16.54C17.65 15.74 18.23 15.74 18.42 16.54Q18.82 18.1 20.38 18.5C21.18 18.69 21.18 19.27 20.38 19.46Q18.82 19.86 18.42 21.42C18.23 22.22 17.65 22.22 17.46 21.42Q17.06 19.86 15.5 19.46C14.7 19.27 14.7 18.69 15.5 18.5Q17.06 18.1 17.46 16.54Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </AnimatedIcon>
  );
}
