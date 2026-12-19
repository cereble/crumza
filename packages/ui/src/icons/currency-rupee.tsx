import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Currency rupee. */
export function CurrencyRupeeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="currency-rupee">
      <g data-part="letter">
        <path
          data-fill="ink"
          d="M9.61 3.46C12.897 3.46 14.73 5.134 14.73 8.135C14.73 11.136 12.768 12.81 9.25 12.81H7.54"
        />
        <g data-part="top">
          <path data-fill="ink" d="M5.49 3.46H18.51" />
        </g>
        <g data-part="cross">
          <path data-fill="ink" d="M5.49 8.135H18.51" />
        </g>
        <g data-part="leg">
          <path data-fill="ink" d="M7.54 12.81C5.53 12.81 6.163 13.09 7.52 14.26Q11.47 17.665 15.84 20.65" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
