import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Maple leaf. */
export function MapleLeafIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maple-leaf">
      <g data-part="drift">
        <g data-part="blade">
          <path data-part="stem" d="M12 18Q11.99 20.24 10.75 21.48" />
          <path
            data-fill="solid"
            d="M12 18C9.21 17.61 6.38 16.93 3.82 14.92Q2.96 14.25 3.96 13.83L4.33 13.67Q5.1 13.31 4.59 12.49Q3.86 11.31 3.32 9.94Q2.92 8.95 3.95 9.2L6.16 9.73Q6.93 9.9 6.77 9.06L6.22 6.23Q6.03 5.26 6.92 5.68L8.68 6.49Q9.51 6.88 9.84 6.05Q10.51 4.31 11.53 2.89Q12 2.23 12.47 2.89Q13.49 4.31 14.16 6.05Q14.49 6.88 15.32 6.49L17.08 5.68Q17.97 5.26 17.78 6.23L17.23 9.06Q17.07 9.9 17.84 9.73L20.05 9.2Q21.08 8.95 20.68 9.94Q20.14 11.31 19.41 12.49Q18.9 13.31 19.67 13.67L20.04 13.83Q21.04 14.25 20.18 14.92C17.62 16.93 14.79 17.61 12 18Z"
          />
          <path d="M12 18V16.11" />
          <path data-fill="cutout" d="M12 16.11V8.33M8.52 12.06Q10.34 12.59 12 14.08Q13.66 12.59 15.48 12.06" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
