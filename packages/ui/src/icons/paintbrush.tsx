import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paintbrush, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaintbrushIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush">
      <g data-part="spatter">
        <path d="M2.5 7h.01" />
        <path d="M5.5 3.5h.01" />
        <path d="M8 8.5h.01" />
      </g>
      <g data-part="brush">
        <path data-fill="solid" d="M10 11.5 17.5 4a1.77 1.77 0 0 1 2.5 2.5L12.5 14" />
        <g data-part="tip">
          <path
            data-fill="solid"
            d="M10 11.5C7.5 12 6 13.8 6 16c0 1.6-.8 3-2.5 4 3 .6 6-.2 7.6-1.8 1.4-1.4 1.8-3 1.4-4.2z"
          />
        </g>
        <path data-fill="cutout" d="M10 11.5l2.5 2.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Paintbrush 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaintbrushIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush-2">
      <path data-part="stroke" pathLength="1" d="M2.5 20.5c2.5-1.8 4.5-1.8 6.5-.3s4 1.5 6.5-.2" />
      <g data-part="brush">
        <rect data-fill="solid" x="14.6" y="1.5" width="2.8" height="6.5" rx="1.4" />
        <rect data-fill="solid" x="11.5" y="8" width="9" height="3" rx="0.8" />
        <path data-fill="solid" d="M12 11h8v3a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 12 14z" />
        <path data-fill="cutout" d="M14.5 12.5v2M17.5 12.5v2" />
      </g>
      <g data-part="drops">
        <path d="M21.5 18h.01" />
        <path d="M22.5 15h.01" />
      </g>
    </AnimatedIcon>
  );
}

/** Paintbrush 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaintbrushIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paintbrush-3">
      <path data-part="ring" pathLength="1" d="M15.78 16.18A6.5 6.5 0 1 1 14.1 9.9" />
      <g data-part="glint">
        <path d="M19.5 10.2v2.6M18.2 11.5h2.6" />
      </g>
      <g data-part="orbit">
        <g data-part="level">
          <g data-part="brush">
            <path d="M16.6 7.4 21 3" />
            <path data-fill="solid" d="M17.6 8.4Q16.1 10 14.1 9.9Q14 7.9 15.6 6.4z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
