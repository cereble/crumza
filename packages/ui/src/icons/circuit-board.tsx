import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Circuit board, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CircuitBoardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-board">
      <g data-part="surge">
        <path d="M20.63 3.37L22.04 1.96" />
        <path d="M20.63 20.63L22.04 22.04" />
        <path d="M3.37 20.63L1.96 22.04" />
        <path d="M3.37 3.37L1.96 1.96" />
      </g>
      <g data-part="board">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="3" />
        <path data-fill="cutout" data-part="t1" pathLength="1" d="M16 3v3l-3 3h-3" />
        <g data-part="p1">
          <circle data-fill="hole" cx="8.5" cy="9" r="1.5" />
        </g>
        <path data-fill="cutout" data-part="t2" pathLength="1" d="M8 21v-3l3-3h3" />
        <g data-part="p2">
          <circle data-fill="hole" cx="15.5" cy="15" r="1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Circuit board 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CircuitBoardIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-board-2">
      <g data-part="slot">
        <path d="M4.5 21.5h15" />
      </g>
      <g data-part="sparks">
        <path d="M2.5 20.5.6 19.3M21.5 20.5l1.9-1.2M2 22.3H-.2M22 22.3h2.2" />
      </g>
      <g data-part="card">
        <path d="M7.5 16v3.5M12 16v3.5M16.5 16v3.5" />
        <rect data-fill="solid" x="3" y="5" width="18" height="11" rx="2" />
        <rect data-fill="hole" x="6.5" y="8.5" width="5" height="4" rx="1" />
        <g data-part="led-1">
          <path data-fill="cutout" d="M15 10.5h.01" />
        </g>
        <g data-part="led-2">
          <path data-fill="cutout" d="M18 10.5h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Circuit board 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CircuitBoardIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-board-3">
      <g data-part="halo">
        <circle cx="6.5" cy="7.5" r="1.5" />
        <circle cx="13" cy="4.5" r="1.5" />
        <circle cx="19.5" cy="11" r="1.5" />
      </g>
      <path d="M3.5 21v-5l3-3V9.5" />
      <path d="M10 21v-8.5l3-3v-3" />
      <path d="M16.5 21v-3l3-3v-2" />
      <g data-part="e1">
        <circle data-fill="solid" cx="3.5" cy="20.5" r="1.1" />
      </g>
      <g data-part="e2">
        <circle data-fill="solid" cx="10" cy="20.5" r="1.1" />
      </g>
      <g data-part="e3">
        <circle data-fill="solid" cx="16.5" cy="20.5" r="1.1" />
      </g>
      <g data-part="p1">
        <circle data-fill="solid" cx="6.5" cy="7.5" r="1.5" />
      </g>
      <g data-part="p2">
        <circle data-fill="solid" cx="13" cy="4.5" r="1.5" />
      </g>
      <g data-part="p3">
        <circle data-fill="solid" cx="19.5" cy="11" r="1.5" />
      </g>
    </AnimatedIcon>
  );
}
