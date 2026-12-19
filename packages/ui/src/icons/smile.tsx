import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Smile. */
export function SmileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile">
      <path
        data-part="face"
        data-fill="solid"
        d="M12 2.9C18.24 2.9 21.1 5.76 21.1 12S18.24 21.1 12 21.1S2.9 18.24 2.9 12S5.76 2.9 12 2.9Z"
      />
      <path data-part="eye" data-fill="cutout" d="M8.5 8.76v1.66" />
      <path data-part="wink" data-fill="cutout" d="M15.5 8.76v1.66" />
      <path data-part="lid" opacity="0" data-fill="cutout" d="M15.5 8.76v1.66" />
      <path data-part="mouth" data-fill="cutout" d="M8.541 15.582A4.98 4.98 0 0 0 13.456 16.762" />
      <path data-part="cheek" data-fill="cutout" d="M10.544 16.762A4.98 4.98 0 0 0 15.459 15.582" />
    </AnimatedIcon>
  );
}

/** Grin. */
export function SmileIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile-2">
      <g data-part="face">
        <path
          data-fill="solid"
          d="M12 2.82C18.4 2.82 21.18 5.6 21.18 12S18.4 21.18 12 21.18S2.82 18.4 2.82 12S5.6 2.82 12 2.82Z"
        />
        <g data-part="grin">
          <path data-fill="hole" d="M7.66 11.51V12.45C7.66 15.81 9.37 17.31 12 17.31S16.34 15.81 16.34 12.45V11.51" />
          <g data-part="lip">
            <path stroke="none" data-fill="surface" d="M6.26 9.67H17.74V13.01H6.26Z" />
            <path data-fill="cutout" d="M7.66 13.01C10.02 13.53 13.98 13.53 16.34 13.01" />
          </g>
          <g data-part="left">
            <path data-fill="cutout" d="M6.79 9.73C7.08 8.84 7.61 8.47 8.4 8.47S9.72 8.84 10.01 9.73" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M13.99 9.73C14.28 8.84 14.81 8.47 15.6 8.47S16.92 8.84 17.21 9.73" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Sunglasses. */
export function SmileIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile-3">
      <path
        data-part="face"
        data-fill="solid"
        d="M12 2.86C18.42 2.86 21.14 5.58 21.14 12S18.42 21.14 12 21.14S2.86 18.42 2.86 12S5.58 2.86 12 2.86Z"
      />
      <path data-part="eyes" data-fill="cutout" opacity="0" d="M9 6.65v1M15 6.65v1" />
      <path
        data-part="mouth"
        data-fill="cutout"
        d="M8.88 15.4C9.754 16.401 10.92 16.79 12 16.79S14.246 16.401 15.12 15.4"
      />
      <path
        data-part="shades"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M6.37 8.03C5.65 8.03 5.37 8.28 5.37 9.03C5.37 11.39 6.364 12.13 8.25 12.13C10.05 12.13 10.71 11.68 10.95 10.15C11.01 9.767 11.11 9.65 11.47 9.65H12.53C12.89 9.65 12.99 9.767 13.05 10.15C13.29 11.68 13.95 12.13 15.75 12.13C17.636 12.13 18.63 11.39 18.63 9.03C18.63 8.28 18.35 8.03 17.63 8.03Z"
      />
      <path
        data-part="reflection"
        data-fill="surface"
        stroke="none"
        d="M6.877 10.127l.9 -.9A0.57 0.57 0 0 1 8.583 10.033l-.9 .9A0.57 0.57 0 0 1 6.877 10.127ZM14.377 10.127l.9 -.9A0.57 0.57 0 0 1 16.083 10.033l-.9 .9A0.57 0.57 0 0 1 14.377 10.127Z"
      />
    </AnimatedIcon>
  );
}
