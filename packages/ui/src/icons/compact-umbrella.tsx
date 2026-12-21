import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Compact umbrella. */
export function CompactUmbrellaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="compact-umbrella">
      <path
        data-part="drip-left"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M3.75 10.56Q4 10.2 4.25 10.56C4.59 11.04 5.34 11.84 5.34 12.55C5.34 14.19 2.66 14.19 2.66 12.55C2.66 11.84 3.41 11.04 3.75 10.56Z"
      />
      <path
        data-part="drip-right"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M19.75 10.56Q20 10.2 20.25 10.56C20.59 11.04 21.34 11.84 21.34 12.55C21.34 14.19 18.66 14.19 18.66 12.55C18.66 11.84 19.41 11.04 19.75 10.56Z"
      />
      <g data-part="swing">
        <path data-part="handle" data-fill="ink" d="M12 9.45V18.35C12 22.01 17.1 21.99 17.1 18.35" />
        <path d="M12 4.4V2.6" />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M2.96 12.26C3.26 7.37 6.88 4.22 12 4.22S20.74 7.37 21.04 12.26Q21.1 13.32 20.23 12.78C18.74 11.8 17.05 11.84 15.62 12.83Q15.08 13.23 14.52 12.84C12.94 11.78 11.06 11.78 9.48 12.84Q8.92 13.23 8.38 12.83C6.95 11.84 5.26 11.8 3.77 12.78Q2.9 13.32 2.96 12.26Z"
        />
        <path data-part="gleam" data-fill="cutout" d="M7.15 9Q8.17 7.54 9.9 7.32" />
      </g>
    </AnimatedIcon>
  );
}
