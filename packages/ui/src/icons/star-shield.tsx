import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Star shield. */
export function StarShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="star-shield">
      <g data-part="left" opacity="0">
        <path
          data-fill="solid"
          d="M7.7 12.7L2.97 20.97Q2.37 21.99 3.54 21.61L5.33 21.04Q5.86 20.86 6.21 21.29L7.19 22.43Q7.88 23.25 8.25 22.22L11.41 14.26Z"
        />
      </g>
      <g data-part="right" opacity="0">
        <path
          data-fill="solid"
          d="M16.3 12.7L21.03 20.97Q21.63 21.99 20.46 21.61L18.67 21.04Q18.14 20.86 17.79 21.29L16.81 22.43Q16.12 23.25 15.75 22.22L12.59 14.26Z"
        />
      </g>
      <g data-part="crest">
        <g data-part="seam" opacity="0">
          <path
            stroke="none"
            data-fill="hole"
            d="M2.62 13.2C3.56 17.45 7.01 20.75 10.02 22.12Q12 23.02 13.98 22.12C16.99 20.75 20.44 17.45 21.38 13.2L16 11.9H8Z"
          />
        </g>
        <path
          data-fill="surface"
          d="M12 4.1C13.77 4.1 15.39 5.24 18 5.65C19.9 5.95 20.44 6.56 20.44 8.76V10.24C20.44 15.35 17.17 18.69 13.36 20.48C12.26 21 11.74 21 10.64 20.48C6.83 18.69 3.56 15.35 3.56 10.24V8.76C3.56 6.56 4.1 5.95 6 5.65C8.61 5.24 10.23 4.1 12 4.1Z"
        />
        <g data-part="star">
          <path
            data-fill="hole"
            d="M11.75 7.72Q12 7.24 12.25 7.72L13.07 9.33Q13.42 10 14.17 10.12L15.95 10.41Q16.49 10.5 16.11 10.89L14.84 12.17Q14.3 12.71 14.42 13.46L14.69 15.24Q14.77 15.78 14.29 15.53L12.68 14.72Q12 14.38 11.32 14.72L9.71 15.53Q9.23 15.78 9.31 15.24L9.58 13.46Q9.7 12.71 9.16 12.17L7.89 10.89Q7.51 10.5 8.05 10.41L9.83 10.12Q10.58 10 10.93 9.33Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
