import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cap toss. */
export function CapTossIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cap-toss">
      <g data-part="mortarboard">
        <path
          data-fill="solid"
          d="M6.52 12.77L7.61 17.14C8.14 19.25 10.18 19.84 13.17 19.09C16.16 18.35 17.69 16.87 17.16 14.76L16.07 10.39Z"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M4.69 11.77L17.21 8.64L18.32 13.08L14.25 16.45Q12.81 17.64 10.97 17.27L5.8 16.2Z"
        />
        <g data-part="tassel">
          <path d="M19.52 8.9L20.43 14.86" />
          <path
            data-fill="always"
            stroke="none"
            d="M19.26 15.36C18.82 12.55 21.28 12.18 21.71 14.98Q21.84 15.9 20.62 16.09Q19.39 16.27 19.26 15.36Z"
          />
        </g>
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M3.37 11.81L8.88 7.23Q9.98 6.31 11.38 6.6L18.39 8.06Q20.85 8.57 18.92 10.18L13.42 14.75Q12.31 15.67 10.91 15.38L3.9 13.92Q1.45 13.41 3.37 11.81Z"
        />
      </g>
      <path
        data-part="spark"
        data-fill="always"
        stroke="none"
        d="M4.2 2.49Q4.53 1.43 4.86 2.49C5.39 3.88 5.39 3.88 6.78 4.41Q7.84 4.74 6.78 5.07C5.39 5.6 5.39 5.6 4.86 6.99Q4.53 8.05 4.2 6.99C3.67 5.6 3.67 5.6 2.28 5.07Q1.22 4.74 2.28 4.41C3.67 3.88 3.67 3.88 4.2 2.49Z"
      />
      <path
        data-part="glint"
        data-fill="always"
        stroke="none"
        d="M3.56 18.35Q3.79 17.63 4.02 18.35C4.38 19.31 4.38 19.31 5.34 19.67Q6.06 19.9 5.34 20.13C4.38 20.49 4.38 20.49 4.02 21.45Q3.79 22.17 3.56 21.45C3.2 20.49 3.2 20.49 2.24 20.13Q1.52 19.9 2.24 19.67C3.2 19.31 3.2 19.31 3.56 18.35Z"
      />
      <path data-part="twist" opacity="0" d="M8.52 21.33Q7.72 20.23 8.77 19.09" />
      <path data-part="sprinkle" opacity="0" d="M14.21 19.55L14.7 20.26" />
      <path data-part="curl" opacity="0" d="M19.3 20.08Q20.82 19.82 20.97 18.52" />
    </AnimatedIcon>
  );
}
