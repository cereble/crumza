import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Building, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BuildingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="building">
      <path d="M2.5 21h19" />
      <g data-part="dust">
        <path d="M4 19 2 17.5M20 19l2-1.5M3.5 22.5H1.5M20.5 22.5h2" />
      </g>
      <g data-part="jump">
        <path data-fill="solid" d="M5.5 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16z" />
        <g data-part="w1">
          <path data-fill="cutout" d="M9.5 7h.01" />
          <path data-fill="cutout" d="M14.5 7h.01" />
        </g>
        <g data-part="w2">
          <path data-fill="cutout" d="M9.5 10.5h.01" />
          <path data-fill="cutout" d="M14.5 10.5h.01" />
        </g>
        <g data-part="w3">
          <path data-fill="cutout" d="M9.5 14h.01" />
          <path data-fill="cutout" d="M14.5 14h.01" />
        </g>
        <g data-part="door">
          <path data-fill="hole" d="M10.5 21v-2.5a1.5 1.5 0 0 1 3 0V21" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Building 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BuildingIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="building-2">
      <g data-part="left">
        <path data-fill="solid" d="M3 21v-8.5A1.5 1.5 0 0 1 4.5 11H8v10z" />
        <path data-fill="cutout" d="M5.5 14.5h.01M5.5 17.5h.01" />
      </g>
      <g data-part="right">
        <path data-fill="solid" d="M16 8h3.5A1.5 1.5 0 0 1 21 9.5V21h-5z" />
        <path data-fill="cutout" d="M18.5 11.5h.01M18.5 14.5h.01M18.5 17.5h.01" />
      </g>
      <g data-part="tall">
        <g data-part="ping">
          <path d="M9.88 -.12a3 3 0 0 1 4.24 0" />
        </g>
        <path data-fill="knockout" d="M8 21V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V21z" />
        <path d="M12 4V2" />
        <path data-fill="cutout" d="M10.75 8h2.5M10.75 11.5h2.5M10.75 15h2.5" />
      </g>
      <path d="M2 21h20" />
    </AnimatedIcon>
  );
}

/** Building 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BuildingIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="building-3">
      <g data-part="beacon">
        <path d="M9.74 0.68L7.68 -0.07" />
        <path d="M10.62 -0.47L9.36 -2.27" />
        <path d="M12 -0.9L12 -3.1" />
        <path d="M13.38 -0.47L14.64 -2.27" />
        <path d="M14.26 0.68L16.32 -0.07" />
      </g>
      <g data-part="thud">
        <path d="M4 21.5H1.5M20 21.5h2.5" />
      </g>
      <g data-part="tower">
        <path data-fill="solid" d="M12 1.5l7 2.75v14L12 21l-7-2.75v-14z" />
        <path data-fill="cutout" d="M5 4.25 12 7l7-2.75M12 7v14" />
        <path data-fill="cutout" d="M7.5 9l2 .8M7.5 12.5l2 .8M7.5 16l2 .8" />
        <path data-fill="cutout" d="M14.5 9.8l2-.8M14.5 13.3l2-.8M14.5 20v-2.7l2-.8v2.7" />
      </g>
    </AnimatedIcon>
  );
}
