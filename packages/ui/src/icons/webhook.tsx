import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Webhook, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WebhookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="webhook">
      <g data-part="ping">
        <path d="M12 22.8L12 25" />
        <path d="M3.69 8.4L1.78 7.3" />
        <path d="M20.31 8.4L22.22 7.3" />
      </g>
      <g data-part="all">
        <g data-part="a1">
          <path d="M12 6.9L19.84 13.52A3.7 3.7 0 0 1 16.8 19.99" />
        </g>
        <g data-part="a2">
          <path d="M17.46 16.35L7.8 19.83A3.7 3.7 0 0 1 3.72 13.96" />
        </g>
        <g data-part="a3">
          <path d="M6.54 16.35L8.36 6.25A3.7 3.7 0 0 1 15.48 5.65" />
        </g>
        <g data-part="n1">
          <circle data-fill="solid" cx="12" cy="6.9" r="0.9" />
        </g>
        <g data-part="n2">
          <circle data-fill="solid" cx="17.46" cy="16.35" r="0.9" />
        </g>
        <g data-part="n3">
          <circle data-fill="solid" cx="6.54" cy="16.35" r="0.9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Webhook 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WebhookIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="webhook-2">
      <g data-part="zap">
        <path d="M20.5 2.3v2.4M19.3 3.5h2.4" />
        <path d="M10.5 2.1v1.8M9.6 3h1.8" />
      </g>
      <g data-part="swing">
        <path d="M6.5 7.5v8a4.5 4.5 0 0 0 9 0v-2l-2.2 2.2" />
        <g data-part="eye">
          <circle data-fill="solid" cx="6.5" cy="5.5" r="2" />
        </g>
        <g data-part="w1">
          <path d="M13.4 9.6a3 3 0 0 1 4.2 0" />
        </g>
        <g data-part="w2">
          <path d="M11.3 7.4a6 6 0 0 1 8.4 0" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Webhook 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WebhookIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="webhook-3">
      <g data-part="ring">
        <circle cx="19" cy="18.5" r="2" />
      </g>
      <g data-part="send">
        <path d="M1.52 6.43L-0.22 6.9" />
        <path d="M1.88 3.7L0.32 2.8" />
        <path d="M4.07 2.02L3.6 0.28" />
      </g>
      <path data-part="l1" pathLength="1" d="M8 5.5h7a3.25 3.25 0 0 1 0 6.5" />
      <path data-part="l2" pathLength="1" d="M9 12a3.25 3.25 0 0 0 0 6.5h7" />
      <g data-part="n1">
        <circle data-fill="solid" cx="5" cy="5.5" r="2" />
      </g>
      <g data-part="n2">
        <circle data-fill="solid" cx="12" cy="12" r="2" />
      </g>
      <g data-part="n3">
        <circle data-fill="solid" cx="19" cy="18.5" r="2" />
      </g>
    </AnimatedIcon>
  );
}
