import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield">
      <g data-part="shot-1">
        <path d="M0.5 1l2 2" />
      </g>
      <g data-part="shot-2">
        <path d="M24.5 10.5h-3" />
      </g>
      <g data-part="shot-3">
        <path d="M12 -3.5v3" />
      </g>
      <g data-part="spark-1">
        <path d="M2.7 5L0.7 5" />
        <path d="M3.23 3.73L1.81 2.31" />
        <path d="M4.5 3.2L4.5 1.2" />
      </g>
      <g data-part="spark-2">
        <path d="M21.07 9.23L22.49 7.81" />
        <path d="M21.6 10.5L23.6 10.5" />
        <path d="M21.07 11.77L22.49 13.19" />
      </g>
      <g data-part="spark-3">
        <path d="M10.12 1.82L8.05 1.06" />
        <path d="M10.85 0.86L9.59 -0.94" />
        <path d="M12 0.5L12 -1.7" />
        <path d="M13.15 0.86L14.41 -0.94" />
        <path d="M13.88 1.82L15.95 1.06" />
      </g>
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M12 2.5c2.2 1.7 4.8 2.5 7.5 2.5v6.5c0 5-3.2 8.2-7.5 10-4.3-1.8-7.5-5-7.5-10V5c2.7 0 5.3-.8 7.5-2.5z"
        />
        <g data-part="gleam">
          <path data-fill="cutout" d="M8 13l2-5.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Shield 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-2">
      <g data-part="snap">
        <path d="M20.49 3.51L21.9 2.1" />
        <path d="M20.49 20.49L21.9 21.9" />
        <path d="M3.51 20.49L2.1 21.9" />
        <path d="M3.51 3.51L2.1 2.1" />
      </g>
      <g data-part="crest">
        <g data-part="q1">
          <path data-fill="solid" d="M4 3.5h8V11H4z" />
        </g>
        <g data-part="q2">
          <path d="M12 3.5h8V11h-8z" />
        </g>
        <g data-part="q3">
          <path d="M4 11h8v10.5C7.5 20 4 16.5 4 11z" />
        </g>
        <g data-part="q4">
          <path data-fill="solid" d="M12 11h8c0 5.5-3.5 9-8 10.5z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Shield 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-3">
      <g data-part="echo">
        <path d="M4 3.5c2.6 1.4 5.4 1.4 8 0 2.6 1.4 5.4 1.4 8 0v8c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10z" />
      </g>
      <g data-part="dust">
        <path d="M6 22.5H3.5M18 22.5h2.5" />
      </g>
      <g data-part="jump">
        <g data-part="crest">
          <path
            data-fill="solid"
            d="M4 3.5c2.6 1.4 5.4 1.4 8 0 2.6 1.4 5.4 1.4 8 0v8c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10z"
          />
          <g data-part="star">
            <path
              data-fill="hole"
              d="M12 8.2L12.94 10.51L15.42 10.69L13.52 12.29L14.12 14.71L12 13.4L9.88 14.71L10.48 12.29L8.58 10.69L11.06 10.51z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
