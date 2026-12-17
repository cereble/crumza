import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** External link, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ExternalLinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link">
      <g data-part="ping">
        <path d="M20.5 0.9L20.5 -1.1" />
        <path d="M22.34 1.66L23.75 0.25" />
        <path d="M23.1 3.5L25.1 3.5" />
      </g>
      <g data-part="box">
        <path data-fill="solid" d="M11 5.5H6A2.5 2.5 0 0 0 3.5 8v10A2.5 2.5 0 0 0 6 20.5h10a2.5 2.5 0 0 0 2.5-2.5v-5" />
      </g>
      <g data-part="link">
        <path data-fill="cutout" d="M11 13l3.75-3.75" />
        <path d="M14.75 9.25 20.5 3.5" />
        <path data-fill="solid" d="M14.5 3.5h6v6" />
      </g>
    </AnimatedIcon>
  );
}

/** External link 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ExternalLinkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link-2">
      <g data-part="glint">
        <path d="M21 0.2L21 -1.8" />
        <path d="M22.98 1.02L24.39 -0.39" />
        <path d="M23.8 3L25.8 3" />
      </g>
      <g data-part="back">
        <path data-fill="solid" d="M6 9.5H5A2.5 2.5 0 0 0 2.5 12v7A2.5 2.5 0 0 0 5 21.5h7a2.5 2.5 0 0 0 2.5-2.5v-1" />
      </g>
      <g data-part="front">
        <rect data-fill="knockout" x="9.5" y="2.5" width="12" height="12" rx="3" />
        <path data-fill="cutout" data-part="stem" pathLength="1" d="M13 11l5-5" />
        <g data-part="head">
          <path data-fill="cutout" d="M14 6h4v4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** External link 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ExternalLinkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="external-link-3">
      <g data-part="ping">
        <path d="M21.09 1.37L20.54 -0.13" />
        <path d="M22.19 1.52L23.11 0.21" />
        <path d="M22.7 2.5L24.3 2.5" />
      </g>
      <g data-part="window">
        <rect data-fill="solid" x="3" y="4" width="18" height="16" rx="2.5" />
        <path data-fill="cutout" d="M3 8.5h18" />
        <path data-fill="cutout" d="M6 6.25h.01" />
        <path data-fill="cutout" d="M8.5 6.25h.01" />
        <g data-part="arrow">
          <path data-fill="cutout" d="M9 17l6-6" />
          <path data-fill="cutout" d="M10.5 11H15v4.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
