import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Seedling. */
export function SeedlingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="seedling">
      <path data-fill="ink" d="M4.35 21.34C8.27 18.71 15.73 18.71 19.65 21.34" />
      <g data-part="stem">
        <path d="M12 19.37V16.95" />
        <g data-part="shoot">
          <path d="M12 17.44V14.95C12 13.07 13.07 11.39 13.91 10.24M12 14.95Q11.11 13.94 9.6 13.62" />
          <path
            data-part="left"
            data-fill="solid"
            d="M9.6 13.62C5.73 14.2 3.16 12.09 3.11 7.62Q3.1 6.66 4.02 7.03C5.22 7.52 6.37 7.53 7.56 8.12C9.06 8.92 9.61 10.36 9.6 13.62Z"
          />
          <path
            data-part="right"
            data-fill="solid"
            d="M13.91 10.24C13.27 6.47 14.74 4.42 17.69 3.83C18.82 3.6 19.44 3.5 19.99 3.22Q20.86 2.77 20.85 3.85C20.81 8.33 18.76 10.71 13.91 10.24Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
