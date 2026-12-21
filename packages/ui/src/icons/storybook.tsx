import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Storybook. */
export function StorybookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="storybook">
      <g data-part="scene">
        <path
          data-part="star"
          pathLength="1"
          data-fill="solid"
          d="M11.44 2.77Q12 1.49 12.56 2.77C13.22 4.28 13.68 4.72 15.27 5.39Q16.49 5.91 15.27 6.43C13.68 7.1 13.22 7.54 12.56 9.05Q12 10.33 11.44 9.05C10.78 7.54 10.32 7.1 8.73 6.43Q7.51 5.91 8.73 5.39C10.32 4.72 10.78 4.28 11.44 2.77Z"
        />
        <path
          data-part="castle"
          pathLength="1"
          data-fill="solid"
          opacity="0"
          d="M3.49 7.24Q3.49 7.84 4.07 7.84C6.26 7.84 8.37 8.3 10.1 9.17V8.39C10.1 5.87 13.9 5.87 13.9 8.39V9.17C15.63 8.3 17.74 7.84 19.93 7.84Q20.51 7.84 20.51 7.24V4.68Q20.51 3.56 19.39 3.56H18.34Q17.8 3.56 17.8 4.1V5.3H14.82V3.22Q14.82 2.33 13.93 2.33H10.07Q9.18 2.33 9.18 3.22V5.3H6.2V4.1Q6.2 3.56 5.66 3.56H4.61Q3.49 3.56 3.49 4.68Z"
        />
      </g>
      <g data-part="pages">
        <path data-part="turn" opacity="0" d="M12 13.71C10.36 12.15 7.62 11.22 4.82 11.16" />
        <path
          data-fill="surface"
          d="M12 13.71C10.04 11.9 7.74 11.07 4.46 11.02C2.97 11 2.5 11.51 2.5 13.03V17.32C2.5 18.74 2.96 19.22 4.42 19.29C7.32 19.43 9 19.97 10.77 21C11.63 21.5 12.37 21.5 13.23 21C15 19.97 16.68 19.43 19.58 19.29C21.04 19.22 21.5 18.74 21.5 17.32V13.03C21.5 11.51 21.03 11 19.54 11.02C16.26 11.07 13.96 11.9 12 13.71Z"
        />
        <path data-fill="cutout" d="M12 14.54V20.4" />
      </g>
    </AnimatedIcon>
  );
}
