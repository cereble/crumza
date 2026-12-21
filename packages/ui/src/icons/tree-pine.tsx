import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tree pine. */
export function TreePineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine">
      <g data-part="pine">
        <path data-fill="ink" d="M12 19.08V21.52" />
        <path
          data-fill="solid"
          d="M12 2.69C12.94 2.69 13.53 3.42 14.57 4.83L16.41 7.31C17.47 8.74 17.13 9.41 15.43 9.41H15.36L17.55 12.13C18.66 13.31 18.34 14.04 16.7 14.04H16.28L18.77 16.59C20.15 17.86 19.7 18.67 17.72 18.67H6.28C4.3 18.67 3.85 17.86 5.23 16.59L7.72 14.04H7.3C5.66 14.04 5.34 13.31 6.45 12.13L8.64 9.41H8.57C6.87 9.41 6.53 8.74 7.59 7.31L9.43 4.83C10.47 3.42 11.06 2.69 12 2.69Z"
        />
        <path data-part="stem" data-fill="cutout" pathLength="1" d="M12 15.77V8.97" />
        <g data-part="fork">
          <path data-fill="cutout" pathLength="1" d="M12 12.68Q10.88 12.29 10.26 11.48" />
          <path data-fill="cutout" pathLength="1" d="M12 14.21Q13.18 13.84 14.13 12.37" />
        </g>
      </g>
      <g data-part="flight" opacity="0">
        <path d="M18.61 7.09v.5" />
        <path data-part="left" pathLength="1" d="M18.61 7.12Q17.86 5.17 16.14 5.16" />
        <path data-part="right" pathLength="1" d="M18.61 7.12Q19.36 5.17 21.08 5.16" />
      </g>
    </AnimatedIcon>
  );
}
