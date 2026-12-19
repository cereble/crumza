import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Award. */
export function AwardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="award">
      <path
        data-part="left"
        data-fill="solid"
        d="M7.83 10.88L4.27 18.18C3.64 19.47 3.69 19.59 4.86 19.36L5.74 19.19Q6.8 18.98 7.3 19.95L7.7 20.75C8.24 21.81 8.37 21.77 8.99 20.49L12.55 13.19Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M16.17 10.88L19.73 18.18C20.36 19.47 20.31 19.59 19.14 19.36L18.26 19.19Q17.2 18.98 16.7 19.95L16.3 20.75C15.76 21.81 15.63 21.77 15.01 20.49L11.45 13.19Z"
      />
      <g data-part="seal">
        <path
          data-fill="surface"
          d="M12 2.78C16.17 2.78 18.8 5.41 18.8 9.58S16.17 16.38 12 16.38S5.2 13.75 5.2 9.58S7.83 2.78 12 2.78Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M11.6 5.57Q12 4.69 12.4 5.57L13.21 7.39Q13.35 7.7 13.69 7.74L15.67 7.95Q16.63 8.06 15.91 8.71L14.44 10.04Q14.19 10.27 14.26 10.6L14.66 12.55Q14.86 13.5 14.02 13.02L12.3 12.03Q12 11.86 11.7 12.03L9.98 13.02Q9.14 13.5 9.34 12.55L9.74 10.6Q9.81 10.27 9.56 10.04L8.09 8.71Q7.37 8.06 8.33 7.95L10.31 7.74Q10.65 7.7 10.79 7.39Z"
        />
      </g>
    </AnimatedIcon>
  );
}
