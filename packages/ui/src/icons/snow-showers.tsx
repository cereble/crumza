import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Snow showers. */
export function SnowShowersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="snow-showers">
      <path
        data-part="bank"
        data-fill="solid"
        d="M8.01 10.78C5.11 10.78 3.85 9.97 3.85 7.93C3.85 6.4 4.59 5.59 5.96 5.23C6.46 5.1 6.82 4.75 7.13 4.35C8.03 3.18 9.18 2.72 11.13 2.72C13.17 2.72 14.18 3.35 14.92 4.51C15.29 5.09 16.06 5.22 16.72 5.22C19.09 5.22 20.15 6.08 20.15 7.99C20.15 9.98 19.06 10.78 16.25 10.78Z"
      />
      <circle data-part="near" data-fill="always" stroke="none" cx="6.31" cy="15.72" r="1.29" />
      <circle data-part="middle" data-fill="always" stroke="none" cx="12" cy="16.69" r="1.29" />
      <circle data-part="far" data-fill="always" stroke="none" cx="17.69" cy="14.47" r="1.29" />
      <path
        data-part="powder"
        d="M3.42 21.81C4.89 20.96 6.42 20.54 8.05 20.54C11.33 20.54 12.32 21.82 15.14 21.82C17.33 21.82 18.59 21.38 20.58 20.66"
      />
    </AnimatedIcon>
  );
}
