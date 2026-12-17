import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Expand, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ExpandIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand">
      <g data-part="sparks">
        <path d="M22.3 1.7l1.6-1.6M1.7 22.3.1 23.9M22.3 6.5h2.2M17.5 1.7V-.5M1.7 17.5H-.5M6.5 22.3v2.2" />
      </g>
      <g data-part="all">
        <path data-part="ne-stem" pathLength="1" d="M13.5 10.5l7-7" />
        <g data-part="ne-head">
          <path data-fill="solid" d="M14.5 3.5h6v6" />
        </g>
        <path data-part="sw-stem" pathLength="1" d="M10.5 13.5l-7 7" />
        <g data-part="sw-head">
          <path data-fill="solid" d="M9.5 20.5h-6v-6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Expand 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ExpandIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand-2">
      <g data-part="snap">
        <path d="M2 12H.2M22 12h1.8M2.6 9.5l-1.6-.8M21.4 9.5l1.6-.8M2.6 14.5l-1.6.8M21.4 14.5l1.6.8" />
      </g>
      <g data-part="up">
        <path d="M8.5 6 12 2.5 15.5 6" />
      </g>
      <g data-part="down">
        <path d="M8.5 18l3.5 3.5 3.5-3.5" />
      </g>
      <g data-part="card">
        <path data-fill="solid" d="M6 10h12a2 1 0 0 1 2 1v2a2 1 0 0 1-2 1h-12a2 1 0 0 1-2-1v-2a2 1 0 0 1 2-1z" />
      </g>
      <g data-part="lines">
        <path data-fill="cutout" d="M7.5 10h9M7.5 14h5" />
      </g>
    </AnimatedIcon>
  );
}

/** Expand 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ExpandIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand-3">
      <g data-part="spark">
        <path d="M21 0.4L21 -1.8" />
        <path d="M22.84 1.16L24.39 -0.39" />
        <path d="M23.6 3L25.8 3" />
      </g>
      <g data-part="goal">
        <path d="M10 3h8.5A2.5 2.5 0 0 1 21 5.5V14" />
      </g>
      <g data-part="box">
        <rect data-fill="solid" x="3" y="10" width="11" height="11" rx="2.5" />
      </g>
    </AnimatedIcon>
  );
}
