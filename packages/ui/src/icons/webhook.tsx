import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Webhook. */
export function WebhookIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="webhook">
      <g data-part="request">
        <path
          data-fill="ink"
          d="M14.74 6.326C14.798 4.667 13.766 3.56 12.097 3.502C10.428 3.443 9.321 4.475 9.263 6.134C9.193 8.153 10.533 8.76 11.743 9.053Q12.834 9.321 13.464 10.494L14.333 12.265"
        />
        <circle data-part="event" data-fill="bead" opacity="0" cx="12" cy="6.28" r="2.74" />
      </g>
      <g data-part="response">
        <path
          data-fill="ink"
          d="M17.085 19.88C18.493 20.76 19.968 20.419 20.853 19.003C21.738 17.587 21.398 16.112 19.99 15.233C18.277 14.163 17.081 15.02 16.222 15.921Q15.445 16.732 14.114 16.691L12.146 16.558"
        />
        <circle data-part="ack" data-fill="bead" opacity="0" cx="18.495" cy="17.53" r="2.74" />
      </g>
      <g data-part="callback">
        <path
          data-fill="ink"
          d="M4.175 15.134C2.709 15.913 2.266 17.361 3.05 18.835C3.834 20.31 5.281 20.753 6.747 19.973C8.53 19.024 8.386 17.56 8.035 16.366Q7.721 15.287 8.422 14.155L9.521 12.517"
        />
        <circle data-part="received" data-fill="bead" opacity="0" cx="5.505" cy="17.53" r="2.74" />
      </g>
    </AnimatedIcon>
  );
}

/** Hook. */
export function WebhookIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="webhook-2">
      <path data-fill="solid" d="M5.54 3.04a2.46 2.46 0 1 1 0 4.92a2.46 2.46 0 1 1 0-4.92Z" />
      <path
        data-part="hook"
        data-fill="ink"
        d="M5.54 7.96V14.4C5.54 18.37 7.15 20.16 10.88 20.16C14.69 20.16 16.22 18.37 16.22 14.4V14.24Q16.22 13.06 15.29 13.85L12.99 15.81"
      />
      <path data-part="near" d="M13.95 9.65C15.23 8.51 17.21 8.51 18.49 9.65" />
      <path data-part="far" d="M11.7 6.65C14.28 4.39 18.16 4.39 20.74 6.65" />
    </AnimatedIcon>
  );
}

/** Nodes. */
export function WebhookIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="webhook-3">
      <path
        data-part="wire"
        d="M6.72 4.8H15.67C18.35 4.8 19.47 5.78 19.47 8.4C19.47 11.09 18.35 12 15.67 12H8.33C5.65 12 4.53 12.91 4.53 15.6C4.53 18.22 5.65 19.2 8.33 19.2H17.28"
      />
      <path
        data-part="source"
        data-fill="surface"
        d="M5.41 2.33c1.64 0 2.47 .83 2.47 2.47s-.83 2.47-2.47 2.47s-2.47-.83-2.47-2.47s.83-2.47 2.47-2.47Z"
      />
      <path
        data-part="relay"
        data-fill="surface"
        d="M12 9.53c1.64 0 2.47 .83 2.47 2.47s-.83 2.47-2.47 2.47s-2.47-.83-2.47-2.47s.83-2.47 2.47-2.47Z"
      />
      <path
        data-part="target"
        data-fill="surface"
        d="M18.59 16.73c1.64 0 2.47 .83 2.47 2.47s-.83 2.47-2.47 2.47s-2.47-.83-2.47-2.47s.83-2.47 2.47-2.47Z"
      />
    </AnimatedIcon>
  );
}
