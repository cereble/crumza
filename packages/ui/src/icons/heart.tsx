import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heart, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HeartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart">
      <g data-part="burst">
        <path d="M12.00 3.00L12.00 1.00" />
        <path d="M20.31 7.80L22.05 6.80" />
        <path d="M20.31 17.40L22.05 18.40" />
        <path d="M12.00 22.20L12.00 24.20" />
        <path d="M3.69 17.40L1.95 18.40" />
        <path d="M3.69 7.80L1.95 6.80" />
      </g>
      <g data-part="heart">
        <path
          data-fill="solid"
          d="M12 20.3s-7.5-4.4-7.5-10.1A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.6c0 5.7-7.5 10.1-7.5 10.1z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Heart 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HeartIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-2">
      <g data-part="heart">
        <path
          data-fill="solid"
          d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"
        />
        <path data-fill="cutout" data-part="beat" pathLength="1" d="M3.2 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.3" />
      </g>
      <g data-part="sparks">
        <path d="M21.5 1.8v2.4M20.3 3h2.4" />
        <path d="M2.5 2v2M1.5 3h2" />
        <path d="M20.5 19.1v1.8M19.6 20h1.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Heart 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HeartIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-3">
      <g data-part="burst">
        <path d="M18 3L18 1" />
        <path d="M21.12 4.8L22.85 3.8" />
        <path d="M21.12 8.4L22.85 9.4" />
        <path d="M18 10.2L18 12.2" />
        <path d="M14.88 8.4L13.15 9.4" />
        <path d="M14.88 4.8L13.15 3.8" />
      </g>
      <g data-part="big">
        <path
          data-fill="solid"
          d="M10.5 19.12s-6 -3.52 -6 -8.08A3.44 3.44 0 0 1 10.5 8.96a3.44 3.44 0 0 1 6 2.08c0 4.56 -6 8.08 -6 8.08z"
        />
      </g>
      <g data-part="orbit">
        <g data-part="level">
          <g data-part="small">
            <path
              data-fill="solid"
              d="M18 9.08s-2.7 -1.58 -2.7 -3.64A1.55 1.55 0 0 1 18 4.51a1.55 1.55 0 0 1 2.7 0.94c0 2.05 -2.7 3.64 -2.7 3.64z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
