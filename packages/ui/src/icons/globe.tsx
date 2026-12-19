import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Globe. */
export function GlobeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe">
      <circle data-part="far" data-fill="always" cx="12" cy="12" r="0.82" />
      <g data-part="world">
        <path
          data-fill="surface"
          d="M12 3.34C17 3.34 20.66 7 20.66 12C20.66 17 17 20.66 12 20.66C7 20.66 3.34 17 3.34 12C3.34 7 7 3.34 12 3.34Z"
        />
        <path
          data-fill="cutout"
          d="M12 3.34C7.05 5.29 7.05 18.71 12 20.66C16.95 18.71 16.95 5.29 12 3.34ZM3.34 12H20.66"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M2.72 9.65Q2.52 11.15 3.91 11.15H4.57V12.85H3.91Q2.52 12.85 2.72 14.35Q1.6 12 2.72 9.65ZM21.28 9.65Q21.48 11.15 20.09 11.15H19.43V12.85H20.09Q21.48 12.85 21.28 14.35Q22.4 12 21.28 9.65ZM9.1 1.93V2.8Q11.55 2.41 9.84 4.02L10.55 4.92Q12 3.75 13.45 4.92L14.16 4.02Q12.45 2.41 14.9 2.8V1.93ZM9.1 22.07V21.2Q11.55 21.59 9.84 19.98L10.55 19.08Q12 20.25 13.45 19.08L14.16 19.98Q12.45 21.59 14.9 21.2V22.07Z"
        />
      </g>
      <g data-part="near" opacity="0">
        <circle data-fill="paper" stroke="none" cx="12" cy="12" r="2.99" />
        <circle data-fill="always" cx="12" cy="12" r="0.82" />
      </g>
    </AnimatedIcon>
  );
}

/** Desk globe. */
export function GlobeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe-2">
      <path data-part="post" d="M11.27 19.1V21.8M6.87 21.8H15.67" />
      <g data-part="cradle">
        <path d="M14.211 5.466L15.076 4.026Q15.771 2.868 16.694 3.507A8.74 8.74 0 0 1 7.766 18.367Q6.769 17.852 7.464 16.694L8.329 15.254" />
        <circle data-fill="solid" cx="11.27" cy="10.36" r="5.71" />
        <path
          data-fill="cutout"
          d="M13.665 6.374C9.873 6.265 6.999 11.048 8.875 14.346C12.667 14.455 15.541 9.672 13.665 6.374ZM6.487 7.486L16.053 13.234"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M17.791 12.05Q17.357 13.026 16.268 12.371L15.676 12.016L14.801 13.473L15.392 13.829Q16.481 14.483 15.824 15.324Q17.63 14.182 17.791 12.05ZM6.716 5.396Q6.059 6.237 7.148 6.891L7.739 7.247L6.864 8.704L6.272 8.349Q5.183 7.694 4.749 8.67Q4.91 6.538 6.716 5.396Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Orbiting planet. */
export function GlobeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe-3">
      <g data-part="planet">
        <circle data-fill="solid" cx="12" cy="12" r="5.95" />
        <path d="M15.684 7.242C18.301 6.088 19.780 7.090 20.358 8.452C20.968 9.888 19.517 11.232 17.825 12.159M6.019 11.345C3.370 12.426 3.064 14.185 3.642 15.548C4.251 16.984 6.225 16.874 8.068 16.300M7.626 16.365A9.08 2.98 -23 0 0 18.178 11.886" />
        <path data-fill="cutout" d="M8.410 16.236A9.08 2.98 -23 0 0 17.541 12.360" />
        <path
          data-fill="hole"
          stroke="none"
          d="M16.636 11.942Q17.155 11.604 17.483 11.353C18.585 10.519 19.322 12.434 20.225 11.468Q20.415 11.274 20.643 11.069Q19.881 12.652 18.481 14.062C18.977 12.493 18.545 12.677 17.710 13.270L16.968 12.955ZM8.738 15.294Q8.134 15.433 7.726 15.495C6.361 15.708 7.226 17.568 5.904 17.547Q5.632 17.549 5.326 17.571Q6.994 18.123 8.981 18.094C7.508 17.361 7.940 17.178 8.947 16.990L9.236 16.237Z"
        />
      </g>
      <circle data-part="moon" data-fill="always" cx="12" cy="2.4" stroke="none" r="1.3" />
    </AnimatedIcon>
  );
}
