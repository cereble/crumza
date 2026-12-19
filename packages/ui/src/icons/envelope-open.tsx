import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Envelope open. */
export function EnvelopeOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="envelope-open">
      <path
        data-part="hinge"
        d="M2.66 10.55V10.06C2.66 9.14 3.24 8.36 4.64 7.51L9.2 4.66Q12 2.91 14.8 4.66L19.36 7.51C20.76 8.36 21.34 9.14 21.34 10.06V10.55"
      />
      <path
        data-part="note"
        opacity="0"
        data-fill="paper"
        d="M6.44 14.89V6.86C6.44 4.03 7.38 3.21 10.21 3.21H13.79C16.62 3.21 17.56 4.03 17.56 6.86V14.89"
      />
      <path
        data-part="ink"
        opacity="0"
        d="M9.79 8.51C10.65 8.32 10.7 6.82 11.47 6.82C12.64 6.82 11.65 9.52 14.47 8.28"
      />
      <path
        data-part="sleeve"
        data-fill="surface"
        d="M2.66 10.06L9.23 14.07Q12 15.77 14.77 14.07L21.34 10.06V15.04C21.34 19.48 20.09 20.88 15.51 20.88H8.49C3.91 20.88 2.66 19.48 2.66 15.04Z"
      />
    </AnimatedIcon>
  );
}
