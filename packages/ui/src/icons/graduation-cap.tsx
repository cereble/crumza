import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Graduation cap. */
export function GraduationCapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="graduation-cap">
      <g data-part="tassel">
        <path d="M20.57 9.9V16.25" />
        <path
          data-fill="always"
          stroke="none"
          d="M19.61 15.02C19.88 13.85 21.26 13.85 21.53 15.02L21.94 16.83C22.12 17.63 21.91 17.85 20.57 17.85C19.23 17.85 19.02 17.63 19.2 16.83Z"
        />
      </g>
      <g data-part="hat">
        <path data-fill="solid" d="M6.52 10.25V16.74C6.52 20.8 16.68 20.8 16.68 16.74V10.25Z" />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.48 10.25H17.72V15.69L17.53 15.57Q17.53 14.43 16.47 14.92L13.06 16.49Q11.6 17.16 10.14 16.49L6.73 14.92Q5.67 14.43 5.67 15.57L5.48 15.69Z"
        />
        <path
          data-fill="surface"
          d="M3.45 8.84L10.1 5.79Q11.6 5.1 13.1 5.79L19.75 8.84C21.36 9.58 21.36 10.22 19.75 10.96L13.1 14.01Q11.6 14.7 10.1 14.01L3.45 10.96C1.84 10.22 1.84 9.58 3.45 8.84Z"
        />
      </g>
    </AnimatedIcon>
  );
}
