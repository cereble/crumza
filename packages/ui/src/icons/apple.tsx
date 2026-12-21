import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Apple. */
export function AppleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple">
      <g data-part="fruit">
        <path d="M12 8.68C12 6.64 11.62 5.16 10.83 4.25C10.36 3.71 9.58 3.3 8.72 3.02" />
        <path
          data-fill="solid"
          d="M12 8.68C10.67 8.68 9.37 7.52 7.58 7.52C4.86 7.52 3.54 9.63 3.67 12.58C3.82 16.15 5.81 21.05 8.97 21.05C10.19 21.05 10.81 20.4 12.02 20.4C13.26 20.4 13.83 21.05 15.03 21.05C18.27 21.05 20.27 16.26 20.33 12.67C20.38 9.58 18.73 7.38 16.11 7.38C14.59 7.38 13.25 8.68 12 8.68Z"
        />
      </g>
      <path data-part="shine" data-fill="cutout" d="M7.13 13.43C6.98 12.19 7.56 11.1 8.5 10.94" />
      <path
        data-part="leaf"
        data-fill="always"
        stroke="none"
        d="M10.83 4.25C12.18 1.87 15.46 1.66 17.39 2.59C17.78 2.78 17.82 3.02 17.51 3.39C15.96 5.24 13.45 5.75 10.83 4.25Z"
      />
    </AnimatedIcon>
  );
}
