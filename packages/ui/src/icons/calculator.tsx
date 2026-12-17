import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calculator, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CalculatorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calculator">
      <g data-part="spark">
        <path d="M21.5 2.7v2.6M20.2 4h2.6" />
        <path d="M2.5 5.5v2M1.5 6.5h2" />
      </g>
      <g data-part="body">
        <rect data-fill="solid" x="5" y="2.5" width="14" height="19" rx="3" />
        <path data-fill="cutout" data-part="readout" pathLength="1" d="M8.5 7h7" />
        <circle data-fill="hole" cx="12" cy="11.5" r="0.4" />
        <circle data-fill="hole" cx="8.5" cy="15" r="0.4" />
        <circle data-fill="hole" cx="15.5" cy="15" r="0.4" />
        <circle data-fill="hole" cx="8.5" cy="18.5" r="0.4" />
        <circle data-fill="hole" cx="12" cy="18.5" r="0.4" />
        <g data-part="k1">
          <circle data-fill="hole" cx="8.5" cy="11.5" r="0.4" />
        </g>
        <g data-part="k2">
          <circle data-fill="hole" cx="12" cy="15" r="0.4" />
        </g>
        <g data-part="k3">
          <circle data-fill="hole" cx="15.5" cy="11.5" r="0.4" />
        </g>
        <g data-part="k4">
          <circle data-fill="hole" cx="15.5" cy="18.5" r="0.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Calculator 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CalculatorIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calculator-2">
      <g data-part="flash">
        <path d="M12 1L12 -1" />
        <path d="M23 12L25 12" />
        <path d="M12 23L12 25" />
        <path d="M1 12L-1 12" />
      </g>
      <g data-part="tile">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="4" />
        <g data-part="op-plus">
          <path data-fill="cutout" d="M8 6v4M6 8h4" />
        </g>
        <g data-part="op-minus">
          <path data-fill="cutout" d="M14 8h4" />
        </g>
        <g data-part="op-times">
          <path data-fill="cutout" d="M6.5 14.5l3 3M9.5 14.5l-3 3" />
        </g>
        <g data-part="op-equals">
          <path data-fill="cutout" d="M14 14.75h4M14 17.25h4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Calculator 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CalculatorIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calculator-3">
      <g data-part="frame">
        <g data-part="clack-r">
          <path d="M22.5 5l1.5-1M22.5 8l1.5 1M22.5 16l1.5-1M22.5 19l1.5 1" />
        </g>
        <g data-part="clack-l">
          <path d="M1.5 5 0 4M1.5 8 0 9M1.5 10.5 0 9.5M1.5 13.5 0 14.5" />
        </g>
        <path d="M3.5 3.5v17M20.5 3.5v17" />
        <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
        <g data-part="a1">
          <circle data-fill="solid" cx="8" cy="6.5" r="1.25" />
        </g>
        <g data-part="a2">
          <circle data-fill="solid" cx="12.5" cy="6.5" r="1.25" />
        </g>
        <g data-part="b1">
          <circle data-fill="solid" cx="11.5" cy="12" r="1.25" />
        </g>
        <g data-part="b2">
          <circle data-fill="solid" cx="16" cy="12" r="1.25" />
        </g>
        <g data-part="c1">
          <circle data-fill="solid" cx="8" cy="17.5" r="1.25" />
        </g>
        <g data-part="c2">
          <circle data-fill="solid" cx="16" cy="17.5" r="1.25" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
