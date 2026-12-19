import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Syringe. */
export function SyringeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="syringe">
      <path
        data-part="drop"
        data-fill="always"
        stroke="none"
        opacity="0"
        d="M4.65 18.4C4.35 18.4 3.44 19.56 3.44 20.28C3.44 21.84 5.86 21.84 5.86 20.28C5.86 19.56 4.95 18.4 4.65 18.4Z"
      />
      <path data-part="plunger" d="M13.13 10.87L19.01 4.99M17.23 3.21L20.79 6.77" />
      <g data-part="barrel">
        <path d="M4.19 19.81L7.35 16.65" />
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M11.96 6.27L6.79 11.44C5.01 13.22 5.07 14.38 6.86 16.16L7.84 17.14C9.62 18.93 10.78 18.99 12.56 17.21L17.73 12.04"
        />
        <path d="M10.47 4.79L19.21 13.53" />
        <path data-fill="cutout" d="M10.3 9.54L12.08 11.32M7.81 12.03L9.12 13.33" />
      </g>
    </AnimatedIcon>
  );
}
