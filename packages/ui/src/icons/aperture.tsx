import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Aperture. */
export function ApertureIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="aperture">
      <g data-part="barrel">
        <circle data-fill="solid" cx="12" cy="12" r="9.78" />
        <g transform="rotate(0 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(60 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(120 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(180 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(240 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(300 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g data-part="pupil">
          <circle data-fill="hole" cx="12" cy="12" r="3.8" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
