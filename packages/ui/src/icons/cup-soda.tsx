import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cup soda, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CupSodaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda">
      <g data-part="sip">
        <path d="M18.5 2.5h.01" />
      </g>
      <g data-part="fizz">
        <path d="M7.5 5h.01" />
        <path d="M9.6 2.6h.01" />
        <path d="M5.8 2.2h.01" />
      </g>
      <g data-part="cup">
        <g data-part="straw">
          <path d="M12 8.5l1.2-6H16" />
        </g>
        <g data-part="body">
          <path data-fill="solid" d="M6.5 8.5l1.2 11.2a2 2 0 0 0 2 1.8h4.6a2 2 0 0 0 2-1.8l1.2-11.2z" />
          <g data-part="wave">
            <path data-fill="cutout" d="M7.1 14c1.6-.9 3.3-.9 4.9 0s3.3.9 4.9 0" />
          </g>
        </g>
        <path d="M5 8.5h14" />
      </g>
    </AnimatedIcon>
  );
}

/** Cup soda 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CupSodaIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda-2">
      <g data-part="pow">
        <path d="M10.58 3.98L8.65 3.46" />
        <path d="M11.89 2.42L11.04 0.61" />
        <path d="M13.91 2.42L14.76 0.61" />
        <path d="M15.22 3.98L17.15 3.46" />
      </g>
      <g data-part="straw">
        <path d="M11 10l3-8.5" />
      </g>
      <g data-part="cup">
        <g data-part="dome">
          <path d="M6.5 10a5.5 5.5 0 0 1 11 0" />
        </g>
        <path data-fill="solid" d="M7 10l1 9.7a2 2 0 0 0 2 1.8h4a2 2 0 0 0 2-1.8l1-9.7z" />
        <g data-part="p1">
          <path data-fill="cutout" d="M10.2 18.3h.01" />
        </g>
        <g data-part="p2">
          <path data-fill="cutout" d="M13.8 18.3h.01" />
        </g>
        <g data-part="p3">
          <path data-fill="cutout" d="M12 15.4h.01" />
        </g>
        <path d="M5.5 10h13" />
      </g>
    </AnimatedIcon>
  );
}

/** Cup soda 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CupSodaIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cup-soda-3">
      <g data-part="ice">
        <path d="M8.91 -0.19L11.69 1.41L10.09 4.19L7.31 2.59z" />
      </g>
      <g data-part="splash">
        <path d="M7.42 5.3L5.52 4.2" />
        <path d="M8.68 4.24L7.93 2.18" />
        <path d="M10.32 4.24L11.07 2.18" />
        <path d="M11.58 5.3L13.48 4.2" />
      </g>
      <g data-part="bubbles">
        <path d="M7.5 2.5h.01" />
        <path d="M11.5 0.8h.01" />
      </g>
      <g data-part="straw">
        <path d="M14.5 6.5 17 1.5" />
      </g>
      <g data-part="glass">
        <path data-fill="solid" d="M5.5 6.5l1.2 13.2a2 2 0 0 0 2 1.8h6.6a2 2 0 0 0 2-1.8l1.2-13.2z" />
        <g data-part="cube-a">
          <path data-fill="hole" d="M8.67 9.24L11.76 10.07L10.93 13.16L7.84 12.33z" />
        </g>
        <g data-part="cube-b">
          <path data-fill="hole" d="M11.98 15.37L15.03 14.38L16.02 17.43L12.97 18.42z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
