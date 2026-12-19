import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Archive. */
export function ArchiveIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="archive">
      <g data-part="box">
        <path
          data-part="lid"
          data-fill="solid"
          d="M6.44 3.8h11.12c2.9 0 3.86.37 3.86 1.95S20.46 7.7 17.56 7.7H6.44c-2.9 0-3.86-.37-3.86-1.95s.96-1.95 3.86-1.95Z"
        />
        <path
          data-part="folder"
          opacity="0"
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M6.6 12.95V6.6c0-2.16.61-2.8 2.74-2.8h1.13c1.62 0 1.65 1.85 3.33 1.85h.8c2.17 0 2.8.62 2.8 2.81V12.95"
        />
        <g data-part="drawer">
          <path
            data-fill="surface"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M5.34 10.79h13.32q1.04 0 1.04 1.05c-.04 6.96-1.05 8.36-5.66 8.36H9.96c-4.61 0-5.62-1.4-5.66-8.36q0-1.05 1.04-1.05Z"
          />
          <g data-part="handle">
            <path data-part="short" data-fill="cutout" d="M9.11 15.14h1.96" />
            <path data-part="long" data-fill="cutout" d="M11.07 15.14h3.82" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
