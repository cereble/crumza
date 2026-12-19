import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Planet. */
export function PlanetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="planet">
      <g data-part="saturn">
        <path
          data-fill="solid"
          d="M9.043 6.665C12.261 4.881 15.551 5.824 17.335 9.043S18.176 15.551 14.957 17.335 8.449 18.176 6.665 14.957 5.824 8.449 9.043 6.665Z"
        />
        <path d="M5.507 12.992C3.647 14.401 2.848 15.724 3.42 16.756C4.361 18.453 7.774 17.578 13.372 14.475S21.521 8.941 20.58 7.244C20.008 6.212 18.463 6.188 16.282 7.019" />
        <path data-fill="cutout" stroke="none" d="M9.783 16.293Q11.518 15.503 13.372 14.475T16.815 12.395" />
      </g>
      <g data-part="transit">
        <circle data-fill="paper" stroke="none" cx="6.272" cy="3.61" r="2.445" />
        <circle data-fill="always" stroke="none" cx="6.272" cy="3.61" r="1.27" />
      </g>
    </AnimatedIcon>
  );
}
