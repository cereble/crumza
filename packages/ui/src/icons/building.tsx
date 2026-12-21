import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Building. */
export function BuildingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="building">
      <g data-part="office">
        <path
          data-fill="solid"
          d="M4.15 18.85V9.23C4.15 6.03 5.37 4.7 8.41 4.18L14.48 3.19C18.04 2.61 19.85 4.19 19.85 7.51V18.85"
        />
        <g data-part="upstairs">
          <path data-fill="cutout" d="M8.13 8.21l1.67-.27M14.2 7.22l1.67-.27" />
        </g>
        <g data-part="downstairs">
          <path data-fill="cutout" d="M8.13 12.28l1.67-.27M14.2 11.29l1.67-.27" />
        </g>
      </g>
      <path data-fill="solid" d="M4.15 15.85V20.94H19.85V15.85" />
      <path data-fill="cutout" d="M10.98 16.15H13.02" />
      <g data-part="left-door">
        <path data-fill="cutout" d="M9.84 20.88V17.31Q9.84 16.15 11 16.15H12.79" />
      </g>
      <g data-part="right-door">
        <path data-fill="cutout" d="M14.16 20.88V17.31Q14.16 16.15 13 16.15H11.21" />
      </g>
      <path data-fill="ink" d="M2.26 20.94H21.74" />
    </AnimatedIcon>
  );
}
