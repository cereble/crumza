import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Video off. */
export function VideoOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="video-off">
      <g data-part="recorder">
        <path
          data-fill="solid"
          d="M5.65 6.19C3.48 6.47 2.78 7.72 2.78 10.54V13.48C2.78 16.92 4.01 18.15 7.45 18.15H10.06C12.77 18.15 14.03 17.43 14.38 14.92"
        />
        <path data-fill="ink" d="M4.07 4.61L18.92 19.46" />
      </g>
      <path
        data-part="lens"
        data-fill="solid"
        d="M12.71 5.86C14.38 6.04 15.05 7.2 15.22 8.72Q15.28 9.25 15.75 8.99L19.3 7.08C20.78 6.28 21.32 6.6 21.32 8.27V13.28Q21.32 15.21 19.95 13.84L12.79 6.68Q11.82 5.76 12.71 5.86Z"
      />
    </AnimatedIcon>
  );
}
