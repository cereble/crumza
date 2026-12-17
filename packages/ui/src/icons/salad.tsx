import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Salad, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SaladIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad">
      <g data-part="bits">
        <path d="M10 2.5h.01" />
        <path d="M15.5 1.5h.01" />
      </g>
      <g data-part="leaf-a">
        <path data-fill="solid" d="M4.5 12.5C3.5 9 4.5 6 7 4c3 1.8 4.6 5 4 8.5z" />
        <path data-fill="cutout" d="M7.7 11.3 7.2 7.6" />
      </g>
      <g data-part="leaf-b">
        <path data-fill="solid" d="M15.5 12.5c0-3 1.3-5.5 3.7-6.5 1.2 2.2 1.2 4.5.3 6.5z" />
      </g>
      <g data-part="tomato">
        <path data-fill="knockout" d="M11 12.5a2.6 2.6 0 1 1 4.5 0z" />
      </g>
      <g data-part="bowl">
        <path data-fill="solid" d="M3 12.5h18c0 4.4-3.1 8-7 8h-4c-3.9 0-7-3.6-7-8z" />
        <path data-fill="cutout" d="M5 12.5h14" />
      </g>
    </AnimatedIcon>
  );
}

/** Salad 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SaladIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad-2">
      <g data-part="zing">
        <path d="M16.36 1.47L17.05 -0.2" />
        <path d="M22.53 7.64L24.2 6.95" />
        <path d="M22.53 16.36L24.2 17.05" />
        <path d="M16.36 22.53L17.05 24.2" />
        <path d="M7.64 22.53L6.95 24.2" />
        <path d="M1.47 16.36L-0.2 17.05" />
        <path d="M1.47 7.64L-0.2 6.95" />
        <path d="M7.64 1.47L6.95 -0.2" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="mix">
        <g data-part="leaf">
          <path data-fill="hole" d="M6.8 14.8c-.6-3.6 1.6-7 5.9-7.6.6 3.6-1.6 7-5.9 7.6z" />
          <path d="M8.4 12.9l2.2-3" />
        </g>
        <g data-part="tomato">
          <circle data-fill="hole" cx="15.2" cy="14.6" r="2.2" />
        </g>
        <g data-part="d1">
          <path data-fill="cutout" d="M16 8.3h.01" />
        </g>
        <g data-part="d2">
          <path data-fill="cutout" d="M10.3 17.6h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Salad 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SaladIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="salad-3">
      <g data-part="hit">
        <path d="M11.2 1.6v2.4M10 2.8h2.4" />
      </g>
      <g data-part="sway">
        <path d="M22 8h1.5M22.5 12h2" />
      </g>
      <g data-part="fork">
        <path d="M3.5 3v4.5a2.5 2.5 0 0 0 5 0V3M6 3v18.5" />
      </g>
      <g data-part="leaf">
        <path data-fill="solid" d="M16 20.5c-3.6-2-5-6-4-10 .7-2.8 2.2-5.2 4-7 1.8 1.8 3.3 4.2 4 7 1 4-.4 8-4 10z" />
        <path data-fill="cutout" data-part="rib" pathLength="1" d="M16 20.5v-9.5" />
        <path data-fill="cutout" data-part="v1" pathLength="1" d="M16 14.5l2-2" />
        <path data-fill="cutout" data-part="v2" pathLength="1" d="M16 17.5l-2-2" />
      </g>
    </AnimatedIcon>
  );
}
