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

/** Buildings. */
export function BuildingIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="building-2">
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

/** Tower. */
export function BuildingIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="building-3">
      <g data-part="front">
        <path
          data-fill="solid"
          d="M13.28 20.99C12.66 21.11 11.91 21.08 11.08 20.78L5.7 18.86C4.09 18.28 3.31 17.15 3.31 15.39V8.61C3.31 6.85 4.09 5.72 5.7 5.14L11.08 3.22C11.91 2.92 12.66 2.89 13.28 3.01"
        />
        <path data-fill="cutout" d="M13.55 2.99V21.01" />
        <g data-part="upper">
          <path data-fill="cutout" d="M7.14 8.84 9.72 8" />
        </g>
        <g data-part="middle">
          <path data-fill="cutout" d="M7.07 12h2.72" />
        </g>
        <g data-part="lower">
          <path data-fill="cutout" d="M7.14 15.16 9.72 16" />
        </g>
      </g>
      <g data-part="side">
        <path
          data-fill="solid"
          d="M13.82 3.06C14.21 3.19 14.78 3.37 15.11 3.54L18.67 5.5C20.07 6.21 20.65 7.09 20.65 8.63V15.37C20.65 16.91 20.07 17.79 18.67 18.5L15.11 20.46C14.78 20.63 14.21 20.81 13.82 20.94"
        />
        <path data-fill="cutout" d="M13.55 2.99V21.01" />
        <g data-part="lift">
          <path data-fill="cutout" d="M17.1 12.85V15.42" />
        </g>
      </g>
      <path stroke="none" data-fill="cutout" d="M13.55 1.15V22.85" />
    </AnimatedIcon>
  );
}
