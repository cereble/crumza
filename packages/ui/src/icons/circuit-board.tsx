import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Circuit board. */
export function CircuitBoardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-board">
      <g data-part="board">
        <path
          data-fill="solid"
          d="M8 2.7H16C20 2.7 21.3 4 21.3 8V16C21.3 20 20 21.3 16 21.3H8C4 21.3 2.7 20 2.7 16V8C2.7 4 4 2.7 8 2.7Z"
        />
        <path
          data-fill="cutout"
          d="M3.87 8.25H4.55Q5.7 8.25 5.7 9.4V11.25Q5.7 12.49 6.43 13.32M20.13 15.75H19.45Q18.3 15.75 18.3 14.6V12.75Q18.3 11.51 17.57 10.68"
        />
        <circle data-fill="knockout" cx="7.6" cy="14.7" r="1.81" />
        <circle data-fill="knockout" cx="16.4" cy="9.3" r="1.81" />
      </g>
      <path data-part="bridge" data-fill="cutout" d="M8.2486 13.0102L10.3719 7.479" />
      <circle
        data-part="source"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        cx="7.6"
        cy="14.7"
        r="1.55"
      />
      <circle
        data-part="receiver"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        cx="16.4"
        cy="9.3"
        r="1.55"
      />
    </AnimatedIcon>
  );
}
