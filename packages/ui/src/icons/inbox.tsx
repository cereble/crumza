import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Inbox. */
export function InboxIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="inbox">
      <path
        data-part="envelope"
        data-fill="solid"
        d="M9.87 3.14H14.13C16.6 3.14 17.49 3.94 17.49 6.32V7.69C17.49 10.04 16.6 10.96 14.13 10.96H9.87C7.4 10.96 6.51 10.04 6.51 7.69V6.32C6.51 3.94 7.4 3.14 9.87 3.14Z"
      />
      <path data-part="crease" data-fill="cutout" d="M9.32 6.26L10.96 7.32Q12 8 13.04 7.32L14.68 6.26" />
      <g data-part="drawer">
        <path
          data-fill="paper"
          stroke="none"
          d="M4.24 11.92H19.76V18.06Q19.76 20.89 16.05 20.89H7.95Q4.24 20.89 4.24 18.06Z"
        />
        <path d="M2.47 14.86Q2.47 13.95 2.58 12.72L3.03 9.16M21.53 14.86Q21.53 13.95 21.42 12.72L20.97 9.16" />
        <path
          data-fill="solid"
          d="M2.47 14.82Q2.47 13.87 3.45 13.87H7.08C9.25 13.87 8.75 16.5 12 16.5C15.25 16.5 14.75 13.87 16.92 13.87H20.55Q21.53 13.87 21.53 14.82C21.53 20.34 20.44 21.3 15.76 21.3H8.24C3.56 21.3 2.47 20.34 2.47 14.82Z"
        />
      </g>
    </AnimatedIcon>
  );
}
