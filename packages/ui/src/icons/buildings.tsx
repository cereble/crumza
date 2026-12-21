import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Buildings. */
export function BuildingsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="buildings">
      <path data-fill="solid" d="M2.04 15.11V20.94H21.96V15.11" />
      <g data-part="spire">
        <path
          data-fill="solid"
          d="M8.33 19.24V7.79C8.33 6.32 8.97 5.66 10.46 5.66H13.54C15.03 5.66 15.67 6.32 15.67 7.79V19.24"
        />
        <g data-part="mast">
          <path d="M12 5.66V3.06" />
        </g>
        <path data-fill="cutout" d="M11.48 9.42h1.04M11.48 13.23h1.04" />
      </g>
      <g data-part="west">
        <path data-fill="solid" d="M2.04 19.24V14.96C2.04 13.29 2.69 12.39 4.41 11.94L8.33 10.9V19.24" />
        <path data-fill="cutout" d="M5.18 15.17V16.91M8.33 10.89V19.19" />
      </g>
      <g data-part="east">
        <path data-fill="solid" d="M21.96 19.24V13.46C21.96 11.79 21.31 10.89 19.59 10.44L15.67 9.4V19.24" />
        <path data-fill="cutout" d="M18.82 13.88V16.91M15.67 9.39V19.19" />
      </g>
      <path data-fill="cutout" d="M12 17.04V20.8M8.33 15.4V20.82M15.67 15.4V20.82" />
      <path d="M1.45 20.94H22.55" />
    </AnimatedIcon>
  );
}
