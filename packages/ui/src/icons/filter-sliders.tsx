import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Filter sliders. */
export function FilterSlidersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter-sliders">
      <path d="M2.75 4.18H21.25M2.75 12H21.25M2.75 19.82H21.25" />
      <path
        data-part="top"
        data-fill="surface"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M15.75 2.07C17.29 2.07 17.86 2.64 17.86 4.18S17.29 6.29 15.75 6.29S13.64 5.72 13.64 4.18S14.21 2.07 15.75 2.07Z"
      />
      <path
        data-part="middle"
        data-fill="surface"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M8.25 9.89C9.79 9.89 10.36 10.46 10.36 12S9.79 14.11 8.25 14.11S6.14 13.54 6.14 12S6.71 9.89 8.25 9.89Z"
      />
      <path
        data-part="bottom"
        data-fill="surface"
        fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
        d="M13.5 17.71C15.04 17.71 15.61 18.28 15.61 19.82S15.04 21.93 13.5 21.93S11.39 21.36 11.39 19.82S11.96 17.71 13.5 17.71Z"
      />
    </AnimatedIcon>
  );
}
