import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bin. */
export function BinIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bin">
      <g data-part="flight" opacity="0">
        <g data-part="paper">
          <path
            data-fill="always"
            stroke="none"
            d="M19.06 2.29Q19.17 1.91 19.64 1.72L20.54 1.32Q21.14 1.06 21.67 1.52L22.37 2.14Q22.81 2.51 22.7 3.2L22.55 4.14Q22.45 4.74 21.66 4.93L20.83 5.1Q20.23 5.21 19.76 4.8L19.15 4.24Q18.67 3.82 18.82 3.2Z"
          />
        </g>
      </g>
      <g data-part="bin">
        <path
          data-fill="surface"
          d="M4.46 5.07L5.69 15.63C6.08 18.97 7.26 19.86 10.61 19.86H13.39C16.74 19.86 17.92 18.97 18.31 15.63L19.54 5.07"
        />
        <path d="M3.13 4.87C7.48 5.5 16.52 5.5 20.87 4.87" />
        <path data-fill="cutout" d="M8.35 9.48L8.98 15.52M12 9.51V15.58M15.65 9.48L15.02 15.52" />
      </g>
    </AnimatedIcon>
  );
}
