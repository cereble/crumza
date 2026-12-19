import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Filter. */
export function FilterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter">
      <g data-part="left" opacity="0">
        <path data-fill="ink" d="M6.75 1.92v.16" />
      </g>
      <g data-part="middle" opacity="0">
        <path data-fill="ink" d="M12 1.92v.16" />
      </g>
      <g data-part="right" opacity="0">
        <path data-fill="ink" d="M17.25 1.92v.16" />
      </g>
      <g data-part="funnel">
        <path
          data-fill="solid"
          d="M6 4.4H18C20.08 4.4 21.08 4.7 21.08 5.84C21.08 7.48 18.22 9.64 15.75 11.92C14.65 12.94 14.35 13.62 14.35 15.1V17.47C14.35 18.54 14.1 18.91 13.13 19.38L11.46 20.18C10.16 20.8 9.65 20.44 9.65 19.07V15.1C9.65 13.62 9.35 12.94 8.25 11.92C5.78 9.64 2.92 7.48 2.92 5.84C2.92 4.7 3.92 4.4 6 4.4Z"
        />
        <g data-part="sift" opacity="0">
          <path data-fill="cutout" d="M12 8.65v.38" />
        </g>
      </g>
      <g data-part="drop" opacity="0">
        <path data-fill="ink" d="M12.1 22.15v.39" />
      </g>
    </AnimatedIcon>
  );
}

/** Filter lines. */
export function FilterIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter-2">
      <path data-part="top-left" data-fill="ink" d="M4.84 5.6C6.36 6.04 8.76 6.06 11.88 6.06" />
      <path data-part="top-right" data-fill="ink" d="M19.16 5.6C17.64 6.04 15.24 6.06 12.12 6.06" />
      <path data-part="middle-left" data-fill="ink" d="M7.34 11.76C8.38 11.96 10.06 12 11.88 12" />
      <path data-part="middle-right" data-fill="ink" d="M16.66 11.76C15.62 11.96 13.94 12 12.12 12" />
      <path data-part="lower-left" data-fill="ink" d="M9.77 17.96Q10.56 18.06 11.88 18.06" />
      <path data-part="lower-right" data-fill="ink" d="M14.23 17.96Q13.44 18.06 12.12 18.06" />
      <circle
        data-part="bead"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        opacity="0"
        cx="12"
        cy="2"
        r="1.29"
      />
    </AnimatedIcon>
  );
}

/** Sliders. */
export function FilterIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter-3">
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
