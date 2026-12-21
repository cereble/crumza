import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Landing. */
export function LandingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="landing">
      <g data-part="ground" opacity="0">
        <path pathLength="1" d="M7.85 21.12H3.53" />
        <path pathLength="1" d="M16.15 21.12H20.47" />
      </g>
      <g data-part="aircraft">
        <path d="M12 9.2V3.15M9.14 5.9L11.34 6.33Q12 6.46 12.66 6.33L14.86 5.9" />
        <g data-part="left-wing">
          <path d="M2.12 10.9C2.44 11.41 2.95 11.66 4.41 11.91L8.96 12.69" />
          <circle data-fill="solid" cx="4.75" cy="14.06" r="1.5" />
        </g>
        <g data-part="right-wing">
          <path d="M21.88 10.9C21.56 11.41 21.05 11.66 19.59 11.91L15.04 12.69" />
          <circle data-fill="solid" cx="19.25" cy="14.06" r="1.5" />
        </g>
        <g data-part="gear">
          <path d="M12 15V18.04M10.65 19.68V19.35C10.65 18.58 11.19 18.04 12 18.04S13.35 18.58 13.35 19.35V19.68" />
        </g>
        <path
          data-fill="surface"
          d="M12 8.83C14.05 8.83 15.18 10.11 15.18 12.09C15.18 14.11 14.04 15.45 12 15.45C9.96 15.45 8.82 14.11 8.82 12.09C8.82 10.11 9.95 8.83 12 8.83Z"
        />
        <path data-fill="cutout" stroke="none" d="M10.79 11.75Q12 11.45 13.21 11.75" />
      </g>
    </AnimatedIcon>
  );
}
