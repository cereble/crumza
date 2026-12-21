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
