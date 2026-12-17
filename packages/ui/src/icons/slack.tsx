import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Slack, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SlackIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="slack">
      <g data-part="wheel">
        <g data-part="arm-a">
          <path data-fill="solid" d="M13.35 3.85A1.37 1.37 0 0 1 16.09 3.85L16.09 9.28A1.37 1.37 0 0 1 13.35 9.28z" />
          <path data-fill="solid" d="M18.78 10.65L18.78 9.28A1.37 1.37 0 1 1 20.15 10.65z" />
        </g>
        <g data-part="arm-b">
          <path
            data-fill="solid"
            d="M20.15 13.35A1.37 1.37 0 0 1 20.15 16.09L14.72 16.09A1.37 1.37 0 0 1 14.72 13.35z"
          />
          <path data-fill="solid" d="M13.35 18.78L14.72 18.78A1.37 1.37 0 1 1 13.35 20.15z" />
        </g>
        <g data-part="arm-c">
          <path data-fill="solid" d="M10.65 20.15A1.37 1.37 0 0 1 7.91 20.15L7.91 14.72A1.37 1.37 0 0 1 10.65 14.72z" />
          <path data-fill="solid" d="M5.22 13.35L5.22 14.72A1.37 1.37 0 1 1 3.85 13.35z" />
        </g>
        <g data-part="arm-d">
          <path data-fill="solid" d="M3.85 10.65A1.37 1.37 0 0 1 3.85 7.91L9.28 7.91A1.37 1.37 0 0 1 9.28 10.65z" />
          <path data-fill="solid" d="M10.65 5.22L9.28 5.22A1.37 1.37 0 1 1 10.65 3.85z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
