import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flame, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FlameIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame">
      <g data-part="gust">
        <path d="M0 8.5h4M-1 12.5h3" />
      </g>
      <g data-part="spark-1">
        <path d="M6 5.5h.01" />
      </g>
      <g data-part="spark-2">
        <path d="M19 4.5h.01" />
      </g>
      <g data-part="flame">
        <path
          data-fill="solid"
          d="M12.5 2.5C12.5 6 18.5 8.5 18.5 14.5A6.5 6.5 0 0 1 5.5 14.5C5.5 12.5 6.3 10.8 7.5 9.5C8 11 8.8 11.8 10 12C9.5 8.5 10.5 5 12.5 2.5z"
        />
        <g data-part="core">
          <path
            data-fill="hole"
            d="M12.5 13.2C11.66 14.57 10.5 15.76 10.5 17A2 2 0 0 0 14.5 17C14.5 15.76 13.34 14.57 12.5 13.2z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Flame 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FlameIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame-2">
      <g data-part="ember-1">
        <path d="M6 8h.01" />
      </g>
      <g data-part="ember-2">
        <path d="M18.5 6.5h.01" />
      </g>
      <g data-part="ember-3">
        <path d="M16 2.5h.01" />
      </g>
      <g data-part="flame">
        <path
          data-fill="solid"
          d="M12.38 2.13C12.38 4.75 16.88 6.63 16.88 11.13A4.88 4.88 0 0 1 7.13 11.13C7.13 9.63 7.73 8.35 8.63 7.38C9 8.5 9.6 9.1 10.5 9.25C10.13 6.63 10.88 4 12.38 2.13z"
        />
      </g>
      <g data-part="log-l">
        <path d="M4 17.5 20 21.5" />
      </g>
      <g data-part="log-r">
        <path d="M20 17.5 4 21.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Flame 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FlameIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flame-3">
      <g data-part="smoke">
        <path d="M14.5 9c-1.6-1.2 1.6-2.4 0-3.6s1.6-2.4 0-3.6" />
      </g>
      <g data-part="strike">
        <path d="M17.88 14.34L19.56 12.93" />
        <path d="M18.3 15.6L20.49 15.73" />
        <path d="M17.74 16.81L19.24 18.41" />
        <path d="M16.5 17.3L16.5 19.5" />
      </g>
      <g data-part="burst">
        <path d="M8 7.85L6.03 7.51" />
        <path d="M10.26 3.94L8.97 2.41" />
        <path d="M14.5 2.4L14.5 0.4" />
        <path d="M18.74 3.94L20.03 2.41" />
        <path d="M21 7.85L22.97 7.51" />
      </g>
      <g data-part="match">
        <path d="M4 20.5 11.5 13" />
        <g data-part="fire">
          <path
            data-fill="solid"
            d="M14.81 2.53C14.81 4.7 18.53 6.25 18.53 9.97A4.03 4.03 0 0 1 10.47 9.97C10.47 8.73 10.97 7.68 11.71 6.87C12.02 7.8 12.52 8.3 13.26 8.42C12.95 6.25 13.57 4.08 14.81 2.53z"
          />
        </g>
        <path data-fill="cutout" d="M11.5 13 13 11.5" />
      </g>
    </AnimatedIcon>
  );
}
