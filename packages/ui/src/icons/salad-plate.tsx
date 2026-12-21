import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Salad plate. */
export function SaladPlateIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad-plate">
      <g data-part="plate">
        <path data-fill="solid" d="M2.52 12A9.48 9.48 0 1 1 21.48 12A9.48 9.48 0 1 1 2.52 12Z" />
        <g data-part="lettuce">
          <path
            data-fill="hole"
            d="M13.24 6.77C13.1 10.91 10.7 13.11 6.88 13.28Q6.16 13.3 6.11 12.51C5.83 8.21 7.82 5.9 12.52 6.03Q13.25 6.05 13.24 6.77Z"
          />
          <path d="M5.83 13.49L9.08 10.08" />
        </g>
        <path
          data-part="tomato"
          data-fill="hole"
          d="M12.89 14.67A2.28 2.28 0 1 1 17.45 14.67A2.28 2.28 0 1 1 12.89 14.67Z"
        />
        <path data-part="seed" data-fill="cutout" d="M8.16 16.26L9.26 17.21" />
        <path data-part="sprout" data-fill="cutout" d="M16.57 8.61L16.98 9.09" />
      </g>
    </AnimatedIcon>
  );
}
