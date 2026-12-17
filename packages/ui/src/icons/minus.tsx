import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minus, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MinusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus">
      <g data-part="bar">
        <path d="M5 12h14" />
      </g>
      <g data-part="puff">
        <path d="M2.5 10.5l-1-1M2.5 13.5l-1 1M21.5 10.5l1-1M21.5 13.5l1 1" />
      </g>
    </AnimatedIcon>
  );
}

/** Minus 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MinusIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus-2">
      <g data-part="glint">
        <path d="M18.5 -0.2v2.4M17.3 1h2.4" />
      </g>
      <g data-part="dust">
        <path d="M5 21.5l-2.4.9M19 21.5l2.4.9" />
      </g>
      <g data-part="toss">
        <g data-part="ring">
          <circle data-fill="solid" cx="12" cy="12" r="9" />
          <g data-part="bar">
            <path data-fill="cutout" d="M8 12h8" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Minus 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MinusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus-3">
      <g data-part="press">
        <path d="M7 0.5v3M12 -0.5v3.5M17 0.5v3" />
      </g>
      <g data-part="burst">
        <path d="M2.5 20l-2.2-1.2M2.5 22h-2.4M21.5 20l2.2-1.2M21.5 22h2.4" />
      </g>
      <g data-part="box">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5" />
        <g data-part="bar">
          <path data-fill="cutout" d="M8 12h8" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
