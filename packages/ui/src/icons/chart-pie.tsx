import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart pie. */
export function ChartPieIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie">
      <path
        data-part="whole"
        data-fill="solid"
        d="M10.24 5.14Q10.24 4 9.13 4.29A8.54 8.54 0 1 0 19.71 14.87Q20 13.76 18.86 13.76H12.36C10.72 13.76 10.24 13.28 10.24 11.64Z"
      />
      <path
        data-part="slice"
        data-fill="solid"
        d="M13.7 4.03Q13.7 2.76 14.95 2.98A7.72 7.72 0 0 1 21.02 9.05Q21.24 10.3 19.97 10.3H15.6C14.14 10.3 13.7 9.86 13.7 8.4Z"
      />
    </AnimatedIcon>
  );
}
