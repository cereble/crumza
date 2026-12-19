import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Contrast. */
export function ContrastIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="contrast">
      <path d="M12 2.55A9.45 9.45 0 1 0 12 21.45A9.45 9.45 0 1 0 12 2.55Z" />
      <g data-part="upper">
        <path
          data-fill="solid"
          stroke="none"
          d="M12.625 7.61V5.23Q12.625 3.22 14.23 3.68V3C7.32 1.33 1.33 7.32 3 14.23H3.68Q3.22 12.63 5.23 12.63H7.61V7.61Z"
        />
        <path
          data-fill="always"
          fill="currentColor"
          stroke="none"
          d="M12.625 6.48Q12.625 5.46 11.8 5.46C8.38 5.46 5.46 8.38 5.46 11.8Q5.46 12.63 6.48 12.63H12.01Q12.625 12.63 12.625 12.01Z"
        />
      </g>
      <g data-part="lower">
        <path
          data-fill="solid"
          stroke="none"
          d="M12.625 16.39V18.77Q12.625 20.78 14.23 20.32V21C7.32 22.67 1.33 16.68 3 9.77H3.68Q3.22 11.38 5.23 11.38H7.61V16.39Z"
        />
        <path
          data-fill="always"
          fill="currentColor"
          stroke="none"
          d="M12.625 17.52Q12.625 18.54 11.8 18.54C8.38 18.54 5.46 15.62 5.46 12.2Q5.46 11.38 6.48 11.38H12.01Q12.625 11.38 12.625 11.99Z"
        />
      </g>
    </AnimatedIcon>
  );
}
