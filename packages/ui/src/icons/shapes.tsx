import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shapes, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShapesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes">
      <g data-part="spark">
        <path d="M20.5 4.8v2.4M19.3 6h2.4" />
        <path d="M3.5 6v2M2.5 7h2" />
      </g>
      <g data-part="tri">
        <path data-fill="solid" d="M12 2.5 16.5 10h-9z" />
      </g>
      <g data-part="sq">
        <rect data-fill="solid" x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      </g>
      <g data-part="circ">
        <circle data-fill="solid" cx="17.25" cy="17.25" r="3.75" />
      </g>
    </AnimatedIcon>
  );
}

/** Shapes 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShapesIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes-2">
      <g data-part="bump">
        <path d="M0.4 4L-1.6 4" />
        <path d="M1.45 1.45L0.04 0.04" />
        <path d="M4 0.4L4 -1.6" />
      </g>
      <g data-part="sq">
        <rect data-fill="solid" x="2.5" y="2.5" width="11" height="11" rx="2" />
      </g>
      <g data-part="toss">
        <g data-part="tri">
          <path data-fill="solid" d="M18.5 2.5 21.5 7.5h-6z" />
        </g>
      </g>
      <g data-part="circ">
        <circle data-fill="knockout" cx="15" cy="15.5" r="6" />
      </g>
    </AnimatedIcon>
  );
}

/** Shapes 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShapesIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes-3">
      <g data-part="grid">
        <g data-part="s-circle">
          <circle data-fill="solid" cx="7" cy="7" r="3.5" />
        </g>
        <g data-part="s-square">
          <rect data-fill="solid" x="13.5" y="3.5" width="7" height="7" rx="1.2" />
        </g>
        <g data-part="s-diamond">
          <path data-fill="solid" d="M17 13l4 4-4 4-4-4z" />
        </g>
        <g data-part="s-triangle">
          <path data-fill="solid" d="M7 13.5l3.9 6.6H3.1z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
