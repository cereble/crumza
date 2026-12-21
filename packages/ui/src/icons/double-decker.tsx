import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Double decker. */
export function DoubleDeckerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="double-decker">
      <g data-part="chassis">
        <g data-part="coach">
          <path
            data-fill="solid"
            d="M3.27 7.64C3.27 4.09 4.17 3.12 7.61 3.12H14.29C18.23 3.12 18.52 4.45 19.23 8.06L20.76 15.44C21.03 16.74 19.82 17.61 17.88 17.61H6.28C4.16 17.61 3.27 17.31 3.27 15.44Z"
          />
          <path data-fill="solid" d="M3.56 9.83H19.61" />
          <path data-fill="cutout" d="M6.49 6.46H7.47M10.76 6.46H11.78M15.06 6.46H16.03" />
          <path data-fill="cutout" d="M6.48 12.99H6.92M17.06 12.99H17.51" />
          <g data-part="left">
            <path data-fill="cutout" d="M10.65 16.24V12.89" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M13.35 16.24V12.89" />
          </g>
        </g>
        <circle cx="6.22" cy="19.37" r="2.02" data-fill="surface" />
        <circle cx="6.22" cy="19.37" r="1.15" data-fill="hole" stroke="none" />
        <circle cx="17.78" cy="19.37" r="2.02" data-fill="surface" />
        <circle cx="17.78" cy="19.37" r="1.15" data-fill="hole" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}
