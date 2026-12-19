import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Currency dollar. */
export function CurrencyDollarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="currency-dollar">
      <path data-part="spine" data-fill="ink" d="M12 2.74V5.35M12 18.65V21.26" />
      <path data-part="twin" data-fill="ink" opacity="0" d="M12 2.74V5.35M12 18.65V21.26" />
      <path
        data-part="curve"
        data-fill="ink"
        d="M17.51 7.96C16.87 5.86 15.67 5.36 12 5.36C7.95 5.36 6.19 6.17 6.19 8.55C6.19 10.78 8.04 11.34 12 12C15.96 12.66 17.81 13.22 17.81 15.45C17.81 17.83 16.05 18.64 12 18.64C8.33 18.64 7.13 18.14 6.49 16.04"
      />
    </AnimatedIcon>
  );
}
