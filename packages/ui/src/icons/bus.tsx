import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bus, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus">
      <g data-part="bump">
        <path d="M10 20.5a2 2 0 0 1 4 0" />
      </g>
      <g data-part="road">
        <path d="M2.5 22h3M10.5 22h3M18.5 22h3" />
      </g>
      <g data-part="front-up">
        <g data-part="back-up">
          <g data-part="bus">
            <path
              data-fill="solid"
              d="M5 17.5H4.5A2.5 2.5 0 0 1 2 15V7.5A2.5 2.5 0 0 1 4.5 5H18a4 4 0 0 1 4 4v6a2.5 2.5 0 0 1-2.5 2.5H19"
            />
            <path d="M9 17.5h6" />
            <rect data-fill="hole" x="4.5" y="8" width="3" height="3.5" rx="0.8" />
            <rect data-fill="hole" x="10.5" y="8" width="3" height="3.5" rx="0.8" />
            <rect data-fill="hole" x="16.5" y="8" width="3" height="3.5" rx="0.8" />
            <circle data-fill="knockout" cx="7" cy="17.5" r="2" />
            <circle data-fill="knockout" cx="17" cy="17.5" r="2" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bus 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BusIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus-2">
      <g data-part="speed">
        <path d="M1.5 6h-3M2 13.5h-4" />
      </g>
      <g data-part="skid">
        <path d="M19.98 19.18L20.66 17.31" />
        <path d="M20.65 19.7L22.29 18.55" />
        <path d="M20.9 20.5L22.9 20.5" />
      </g>
      <g data-part="bus">
        <g data-part="lower">
          <path data-fill="solid" d="M5.5 18.5a2 2 0 0 1-2-2v-6h17v6a2 2 0 0 1-2 2" />
          <path d="M9.5 18.5h5" />
          <path data-fill="cutout" d="M6.5 14.2h11" />
          <circle data-fill="knockout" cx="7.5" cy="18.5" r="2" />
          <circle data-fill="knockout" cx="16.5" cy="18.5" r="2" />
        </g>
        <g data-part="upper">
          <path data-fill="solid" d="M3.5 10.5V5A2.5 2.5 0 0 1 6 2.5h12A2.5 2.5 0 0 1 20.5 5v5.5z" />
          <path data-fill="cutout" d="M6.5 6.5h11" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bus 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus-3">
      <g data-part="flash">
        <path d="M5 20.5 3 22.5M19 20.5l2 2M12 21.5v2" />
      </g>
      <path d="M7.5 18.5V21M16.5 18.5V21" />
      <g data-part="bus">
        <g data-part="ear-l">
          <path d="M4.5 8.5H3.2a1 1 0 0 0-1 1V12" />
        </g>
        <g data-part="ear-r">
          <path d="M19.5 8.5h1.3a1 1 0 0 1 1 1V12" />
        </g>
        <rect data-fill="solid" x="4.5" y="3" width="15" height="15.5" rx="3" />
        <path data-fill="cutout" data-part="sign" pathLength="1" d="M9 5.6h6" />
        <rect data-fill="hole" x="7" y="8" width="10" height="5" rx="1.2" />
        <g data-part="lamp-l">
          <path data-fill="cutout" d="M7.6 15.8h.01" />
        </g>
        <g data-part="lamp-r">
          <path data-fill="cutout" d="M16.4 15.8h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
