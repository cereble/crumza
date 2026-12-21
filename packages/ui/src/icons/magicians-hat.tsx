import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Magician’s hat. */
export function MagiciansHatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="magicians-hat">
      <path
        data-part="wish"
        data-fill="solid"
        d="M12 2.23Q13.01 4.57 15.61 5.5Q13.01 6.43 12 8.77Q10.99 6.43 8.39 5.5Q10.99 4.57 12 2.23Z"
      />
      <path
        data-part="left"
        strokeLinecap="butt"
        opacity="0"
        data-fill="solid"
        d="M8.28 12.32C6.55 9.86 5.91 3.68 8.03 3.48C10.64 3.23 10.66 9.65 10.08 12.32"
      />
      <path
        data-part="right"
        strokeLinecap="butt"
        opacity="0"
        data-fill="solid"
        d="M13.92 12.32C13.34 9.65 13.36 3.23 15.97 3.48C18.09 3.68 17.45 9.86 15.72 12.32"
      />
      <g data-part="crown">
        <path
          data-fill="surface"
          d="M5.18 11.45Q5.69 14.13 5.95 17.84C6.16 20.56 6.96 21.38 10.21 21.38H13.79C17.04 21.38 17.84 20.56 18.05 17.84Q18.31 14.13 18.82 11.45Q12 11.97 5.18 11.45Z"
        />
        <path data-fill="cutout" d="M5.72 15.08Q12 15.68 18.28 15.08" />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M4.5 14.96L6.17 15.12M17.83 15.12L19.5 14.96" />
        <path d="M2.63 11.13C7.85 11.9 16.15 11.9 21.37 11.13" />
      </g>
    </AnimatedIcon>
  );
}
