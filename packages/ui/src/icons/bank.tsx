import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bank. */
export function BankIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bank">
      <path
        data-part="roof"
        data-fill="solid"
        d="M4.3 6.8 10 3.6c.88-.49 1.31-.72 2-.72s1.12.23 2 .72l5.7 3.2c1.09.61 1.3.83 1.21 1.15-.09.31-.37.35-1.73.35H4.82c-1.36 0-1.64-.04-1.73-.35-.09-.32.12-.54 1.21-1.15Z"
      />
      <path data-part="left" data-fill="ink" d="M5.25 11.95v5.15M9.25 11.95v5.15" />
      <path data-part="right" data-fill="ink" d="M14.75 11.95v5.15M18.75 11.95v5.15" />
      <g data-part="coin" opacity="0">
        <circle data-fill="solid" cx="12" cy="14.5" r="2.47" />
        <rect data-fill="hole" stroke="none" x="10.925" y="12.82" width="2.15" height="3.36" rx="1.075" />
      </g>
      <path data-part="steps" data-fill="ink" d="M3 21h18" />
    </AnimatedIcon>
  );
}
