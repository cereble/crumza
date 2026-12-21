import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Brick. */
export function BrickIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brick">
      <g data-part="left">
        <path data-fill="solid" d="M6.1 9.25V7.05C6.1 5.6 6.6 5.1 8.05 5.1H8.55C10 5.1 10.5 5.6 10.5 7.05V9.25" />
        <path
          data-fill="solid"
          d="M6.1 9.25H13.5V12.45C13.5 13.55 13.1 13.95 12 13.95S10.5 14.35 10.5 15.45V18.65H6.1C4.54 18.65 4 18.11 4 16.55V11.35C4 9.79 4.54 9.25 6.1 9.25Z"
        />
      </g>
      <g data-part="right">
        <path data-fill="solid" d="M13.5 9.25V7.05C13.5 5.6 14 5.1 15.45 5.1H15.95C17.4 5.1 17.9 5.6 17.9 7.05V9.25" />
        <path
          data-fill="solid"
          d="M17.9 9.25C19.46 9.25 20 9.79 20 11.35V16.55C20 18.11 19.46 18.65 17.9 18.65H10.5V15.45C10.5 14.35 10.9 13.95 12 13.95S13.5 13.55 13.5 12.45V9.25Z"
        />
      </g>
    </AnimatedIcon>
  );
}
