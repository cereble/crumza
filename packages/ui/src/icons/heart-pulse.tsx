import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Heart pulse. */
export function HeartPulseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="heart-pulse">
      <g data-part="heart">
        <path
          data-fill="solid"
          d="M12 20.82C10.78 20.82 7.02 18.03 4.92 15.19C3.33 13.04 2.54 11.42 2.54 8.98C2.54 5.71 4.49 3.62 7.57 3.62C9.37 3.62 10.65 4.33 11.58 5.72C11.86 6.14 12.14 6.14 12.42 5.72C13.35 4.33 14.63 3.62 16.43 3.62C19.51 3.62 21.46 5.71 21.46 8.98C21.46 11.42 20.67 13.04 19.08 15.19C16.98 18.03 13.22 20.82 12 20.82Z"
        />
        <g data-part="pulse">
          <path
            data-fill="cutout"
            d="M6.86 11.5H8.77Q9.15 11.5 9.38 10.97L10.2 9.18Q10.64 8.2 10.98 9.34L12.58 14.4Q12.91 15.4 13.33 14.4L14.38 12Q14.59 11.5 15.15 11.5H17.14"
          />
        </g>
      </g>
      <path data-part="left" opacity="0" d="M4.57 16.12Q5.7 18.11 7.72 19.29" />
      <path data-part="right" opacity="0" d="M19.43 16.12Q18.3 18.11 16.28 19.29" />
    </AnimatedIcon>
  );
}
