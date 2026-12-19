import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Frown. */
export function FrownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown">
      <path
        data-part="head"
        data-fill="solid"
        d="M12 2.72C18.6 2.72 21.28 5.4 21.28 12S18.6 21.28 12 21.28S2.72 18.6 2.72 12S5.4 2.72 12 2.72Z"
      />
      <path data-part="left" data-fill="cutout" d="M8.48 8.64V10.36" />
      <path data-part="right" data-fill="cutout" d="M15.52 8.64V10.36" />
      <path data-part="start" data-fill="cutout" d="M13.022 13.645A3.95 3.95 0 0 0 8.804 15.138" />
      <path data-part="end" data-fill="cutout" d="M10.978 13.645A3.95 3.95 0 0 1 15.196 15.138" />
    </AnimatedIcon>
  );
}

/** Crying. */
export function FrownIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown-2">
      <path
        data-part="head"
        data-fill="solid"
        d="M12 2.72C18.6 2.72 21.28 5.4 21.28 12S18.6 21.28 12 21.28S2.72 18.6 2.72 12S5.4 2.72 12 2.72Z"
      />
      <path data-part="left" data-fill="cutout" d="M8.21 7.68V9.25" />
      <path data-part="right" data-fill="cutout" d="M14.94 7.68V9.25" />
      <path data-part="mouth" data-fill="cutout" d="M8.31 16.36C9.32 14.58 11.71 14.58 12.72 16.36" />
      <path
        data-part="tear"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M16.58 11.46C16.75 11.46 16.9 11.71 17.12 12.05C17.54 12.69 17.88 13.21 17.88 13.76C17.88 14.54 17.38 15.04 16.58 15.04C15.78 15.04 15.28 14.54 15.28 13.76C15.28 13.21 15.62 12.69 16.04 12.05C16.26 11.71 16.41 11.46 16.58 11.46Z"
      />
    </AnimatedIcon>
  );
}

/** Worried. */
export function FrownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown-3">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M12 2.62c6.98 0 9.38 2.4 9.38 9.38S18.98 21.38 12 21.38 2.62 18.98 2.62 12 5.02 2.62 12 2.62Z"
        />
        <path data-part="left-brow" data-fill="cutout" d="M6.85 8.58c1.29-.21 2.09-.66 3.01-1.68" />
        <path data-part="right-brow" data-fill="cutout" d="M17.15 8.58c-1.29-.21-2.09-.66-3.01-1.68" />
        <g data-part="gaze">
          <g data-part="pupils">
            <ellipse data-fill="hole" fill="currentColor" stroke="none" cx="8.35" cy="12" rx="1.02" ry="1.5" />
            <ellipse data-fill="hole" fill="currentColor" stroke="none" cx="15.65" cy="12" rx="1.02" ry="1.5" />
          </g>
          <path data-part="lids" opacity="0" data-fill="cutout" d="M6.93 11.83q1.42.87 2.84 0m4.46 0q1.42.87 2.84 0" />
        </g>
        <path data-part="frown" data-fill="cutout" d="M9.26 17.15c1.33-1.97 4.15-1.97 5.48 0" />
      </g>
    </AnimatedIcon>
  );
}
