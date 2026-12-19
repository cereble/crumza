import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Map. */
export function MapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map">
      <path
        data-part="west"
        data-fill="solid"
        d="M9.45 3.7375 5.15 5.35C3.13 6.11 2.6 6.67 2.6 8.85V16.66C2.6 19.03 3.47 19.54 5.62 18.736L9.45 17.3Z"
      />
      <path
        data-part="east"
        data-fill="solid"
        d="M14.55 20.2625 18.85 18.65C20.87 17.89 21.4 17.33 21.4 15.15V7.34C21.4 4.97 20.53 4.46 18.38 5.264L14.55 6.7Z"
      />
      <g data-part="centre">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M7.65 1.32H15.25V19.7H16.35V22.68H8.75V4.3H7.65Z"
        />
        <path data-fill="solid" stroke="none" d="M8.75 4 15.25 6.438V20L8.75 17.562Z" />
        <path d="M8.75 4.47V17.47M15.25 6.53V19.53" />
        <path data-fill="cutout" d="M8.75 5.91V16.03M15.25 7.97V18.09" />
        <path d="M7.75 4.375Q8.75 4 9.75 4.375L14.25 6.063Q15.25 6.438 16.25 6.063M16.25 19.625Q15.25 20 14.25 19.625L9.75 17.937Q8.75 17.562 7.75 17.937" />
      </g>
    </AnimatedIcon>
  );
}

/** Map marker. */
export function MapIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map-2">
      <g data-part="chart">
        <path
          data-fill="solid"
          d="M2.75 9c0-2.6.86-3.48 3.24-4.38l2.18-.82C11.66 2.49 13.3 6 17.29 4.6l.76-.27c2.36-.85 3.2-.04 3.2 2.37V15c0 2.6-.86 3.48-3.24 4.38l-2.18.82C12.34 21.51 10.7 18 6.71 19.4l-.76.27c-2.36.85-3.2.04-3.2-2.37Z"
        />
        <path data-fill="cutout" data-part="start" d="M6.46 15.2v-.43" />
        <path data-fill="cutout" data-part="bend" d="M7.14 11.14c.85-1.08 2.18-1.4 3.14-.58" />
        <path data-fill="cutout" data-part="turn" d="M11.84 13.97c.62 1.27 2.21 1.83 3.51.78" />
        <g data-part="marker">
          <path data-fill="cutout" data-part="leading" d="M14.35 8.05l3.2 3.2" />
          <path data-fill="cutout" data-part="trailing" d="M14.35 11.25l3.2-3.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Scroll. */
export function MapIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map-3">
      <g data-part="scroll">
        <path data-part="top-edge" d="M5.18 6.9V12.46M18.82 6.9V12.46" />
        <path data-part="bottom-edge" d="M5.18 11.54V17.1M18.82 11.54V17.1" />
        <path data-part="route" d="M8.23 14.26C8.23 10.33 15.77 13.67 15.77 9.74" />
        <path
          data-part="needle"
          data-fill="solid"
          opacity="0"
          d="M9.44 11.7L14.26 9.51Q14.9 9.22 14.61 9.86L12.4 14.6Q12.1 15.24 11.91 14.52L11.37 12.68L9.51 12.15Q8.83 11.96 9.44 11.7Z"
        />
        <g data-part="head">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M5 3.02H16.45C18.2 3.02 18.82 3.64 18.82 5.39V6.84H5C3.51 6.84 2.9 6.36 2.9 4.93S3.51 3.02 5 3.02Z"
          />
        </g>
        <g data-part="foot">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M19 20.98H7.55C5.8 20.98 5.18 20.36 5.18 18.61V17.16H19C20.49 17.16 21.1 17.64 21.1 19.07S20.49 20.98 19 20.98Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
