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

/** Chip card. */
export function CircuitBoardIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-board-2">
      <g data-part="slot" opacity="0">
        <path d="M3.2 19.15C3.2 21.02 3.95 21.65 5.88 21.65H18.12C20.05 21.65 20.8 21.02 20.8 19.15" />
      </g>
      <g data-part="board">
        <path data-fill="ink" d="M7.35 15.86V19.65M12 15.86V19.65M16.65 15.86V19.65" />
        <path
          data-fill="solid"
          d="M7.1 4.28H14.39C15.84 4.28 16.47 4.54 17.49 5.5L19.42 7.33C20.4 8.26 20.83 8.93 20.83 10.28V11.54C20.83 14.39 19.82 15.4 16.97 15.4H7.1C4.25 15.4 3.17 14.39 3.17 11.54V8.14C3.17 5.29 4.25 4.28 7.1 4.28Z"
        />
        <path
          data-fill="hole"
          d="M8.77 7.42C10.54 7.42 11.12 8 11.12 9.84S10.54 12.26 8.77 12.26S6.42 11.68 6.42 9.84S7 7.42 8.77 7.42Z"
        />
        <g data-part="status">
          <g data-part="arm" opacity="0">
            <path data-fill="cutout" d="M14.4 10.6H16.27" />
          </g>
          <g data-part="tick">
            <path data-fill="cutout" d="M14.4 10.6H17.62" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Circuit traces. */
export function CircuitBoardIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-board-3">
      <g data-part="left-wire">
        <path data-fill="ink" d="M3.35 20.8V16.85q0-1 .7-1.7l1.2-1.2q.7-.7 .7-1.7V9.74" />
        <circle data-fill="solid" cx="5.95" cy="8" r="1.74" />
      </g>
      <g data-part="left-signal" opacity="0" fill="currentColor" stroke="none">
        <circle cx="5.95" cy="8" r="1.93" />
        <circle data-fill="hole" stroke="none" cx="5.95" cy="8" r="0.96" />
      </g>
      <g data-part="middle-wire">
        <path data-fill="ink" d="M10.25 20.8V14.5q0-1 .7-1.7l1.2-1.2q.7-.7 .7-1.7V7.39" />
        <circle data-fill="solid" cx="12.85" cy="5.65" r="1.74" />
      </g>
      <g data-part="middle-signal" opacity="0" fill="currentColor" stroke="none">
        <circle cx="12.85" cy="5.65" r="1.93" />
        <circle data-fill="hole" stroke="none" cx="12.85" cy="5.65" r="0.96" />
      </g>
      <g data-part="right-wire">
        <path data-fill="ink" d="M17.1 20.8V18.45q0-1 .7-1.7l1.2-1.2q.7-.7 .7-1.7V11.94" />
        <circle data-fill="solid" cx="19.7" cy="10.2" r="1.74" />
      </g>
      <g data-part="right-signal" opacity="0" fill="currentColor" stroke="none">
        <circle cx="19.7" cy="10.2" r="1.93" />
        <circle data-fill="hole" stroke="none" cx="19.7" cy="10.2" r="0.96" />
      </g>
    </AnimatedIcon>
  );
}
