import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sub. */
export function SubIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sub">
      <g data-part="roll">
        <path
          data-fill="solid"
          d="M4.159 14.466C3.371 14.998 2.982 14.85 2.589 14.017C1.512 11.704 2.599 9.704 5.235 7.926L10.757 4.202C13.393 2.424 15.655 2.165 17.396 4.03C18.021 4.706 18.012 5.122 17.224 5.654Z"
        />
        <path data-fill="cutout" d="M4.45 9.445Q5.554 9.436 6.298 9.948" />
        <path data-fill="cutout" d="M7.387 7.307Q8.491 7.298 9.268 7.86" />
        <path data-fill="cutout" d="M10.397 5.277Q11.5 5.269 12.277 5.83" />
        <path
          data-part="greens"
          d="M5.424 17.666C6.068 15.652 9.162 16.411 10.04 14.191S14.006 13.132 14.931 10.891S18.775 9.867 19.448 7.627"
        />
        <path
          data-fill="solid"
          d="M7.626 19.607C6.946 20.065 6.868 20.468 7.558 20.919C8.866 21.785 10.482 21.516 12.422 20.207L19.452 15.465C21.209 14.28 22.015 12.917 21.701 11.379C21.542 10.57 21.147 10.486 20.467 10.945Z"
        />
      </g>
      <path data-part="steam-one" d="M5.31 5.1C3.61 4.06 6.89 3.58 5.04 2.1" pathLength="1" opacity="0" />
      <path data-part="steam-two" d="M9.44 4.33C7.87 3.27 11.29 3.41 9.04 2.14" pathLength="1" opacity="0" />
    </AnimatedIcon>
  );
}
