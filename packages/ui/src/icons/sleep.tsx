import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sleep. */
export function SleepIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sleep">
      <path
        data-part="moon"
        data-fill="solid"
        d="M2.48 13.63C2.48 11.88 2.65 10.18 3.28 8.83C3.42 8.53 3.68 7.94 4.42 7.94C4.95 7.94 5.39 8.33 5.61 9.1C6.81 13.3 9.63 15.79 14.18 15.79C15.98 15.79 17.23 15.28 18.43 14.68C19.15 14.32 19.82 14.47 20.22 14.97C20.7 15.57 20.3 16.31 20.18 16.58C18.9 19.46 15.88 21.14 11.53 21.14C5.94 21.14 2.48 18.33 2.48 13.63Z"
      />
      <path data-part="z-small" d="M8.82 5.2H12.032Q12.972 5.2 12.58 5.62L9.18 9.26Q8.788 9.68 9.728 9.68H12.94" />
      <path data-part="z-big" d="M16.21 3.16H20.561Q21.501 3.16 21 3.67L16.64 8.11Q16.139 8.62 17.079 8.62H21.43" />
    </AnimatedIcon>
  );
}
