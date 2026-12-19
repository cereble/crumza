import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mailbox. */
export function MailboxIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mailbox">
      <path
        data-part="signal"
        fill="currentColor"
        d="M15.42 8.7V4.33C15.42 3.41 15.8 3.07 16.73 3.07H18.44C19.28 3.07 19.57 3.29 19.57 3.88 19.57 4.46 19.28 4.68 18.44 4.68H15.42"
      />
      <g data-part="cabinet">
        <path
          data-fill="solid"
          d="M7.61 8.7H16C19.56 8.7 21.35 10.53 21.35 14.21V17.6C21.35 20.04 20.63 20.76 18.18 20.76H5.82C3.37 20.76 2.65 20.04 2.65 17.6V14.21C2.65 10.61 4.38 8.7 7.61 8.7Z"
        />
        <path d="M7.61 8.7C10.84 8.7 12.57 10.61 12.57 14.21V20.76" />
        <path stroke="none" data-fill="cutout" d="M11.494 10.336C12.204 11.256 12.57 12.554 12.57 14.21V19.08" />
        <path
          fill="currentColor"
          data-fill="hole"
          stroke="none"
          d="M6.45 13.25H8.77C10.21 13.25 10.21 15.31 8.77 15.31H6.45C5.01 15.31 5.01 13.25 6.45 13.25Z"
        />
      </g>
    </AnimatedIcon>
  );
}
