import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Apple core. */
export function AppleCoreIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple-core">
      <g data-part="core">
        <g data-part="stem">
          <path d="M12.05 8.05C11.95 4.89 10.95 3.2 9.04 3.07" />
          <path
            data-part="leaf"
            data-fill="solid"
            d="M11.42 4.74C12.42 2.3 14.25 2.02 17 2.42C16.1 5.31 13.98 5.32 11.42 4.74Z"
          />
        </g>
        <path
          data-fill="solid"
          d="M12.05 8.05C10.72 8.05 9.85 7.24 8.25 7.24C6.48 7.24 5.26 8.02 4.96 9.4C8.16 9.02 9.63 11.88 8.21 13.73C10.28 15.5 9.3 18.23 6.21 18.87C6.65 20.47 8.16 21.21 9.33 21.21C10.65 21.21 11.1 20.58 12.04 20.58C13.03 20.58 13.73 21.21 14.57 21.21C16.39 21.21 17.29 20.17 17.8 18.86C14.55 18.43 13.56 15.34 15.77 13.91C14.25 11.72 15.75 9.24 19.03 9.44C18.68 8.05 17.22 7.21 15.63 7.21C14.13 7.21 13.15 8.05 12.05 8.05Z"
        />
        <path data-part="pip" data-fill="cutout" d="M12.06 13.42Q11.66 14.53 11.96 15.09" />
      </g>
      <path
        data-part="seed"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M5.15 18.49C4.89 20.61 2.03 20.18 2.59 18.27C2.79 17.58 3.38 17.14 4.46 16.66Q5.23 16.36 5.15 18.49Z"
      />
      <g data-part="shoot" opacity="0">
        <path d="M3.94 18.23Q4.62 15.53 4.03 13.91" />
        <path
          data-part="blade"
          opacity="0"
          data-fill="always"
          stroke="none"
          d="M4.19 15.05C3.72 11.21 5.59 9.76 7.54 10.54C7.62 13.55 6.76 14.9 4.19 15.05Z"
        />
        <path
          data-part="bud"
          opacity="0"
          data-fill="always"
          stroke="none"
          d="M4.38 15.43C2.37 15.25 1.79 14.08 2.02 11.87C3.39 11.81 4.55 13.36 4.38 15.43Z"
        />
      </g>
    </AnimatedIcon>
  );
}
