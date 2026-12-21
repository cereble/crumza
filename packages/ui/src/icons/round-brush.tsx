import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Round brush. */
export function RoundBrushIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="round-brush">
      <path data-fill="ink" d="M8.776 20.743A7.05 7.05 0 0 1 8.776 6.857" />
      <g data-part="sweep">
        <path data-fill="ink" d="M16.981 14.781A7.05 7.05 0 0 1 8.414 20.669" />
        <g data-part="press">
          <g data-part="brush" data-fill="ink">
            <path d="M17.53 6.96Q18.94 5.32 20.8 3.25" />
            <path
              data-fill="surface"
              fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
              d="M14.72 6.98c1.96-1.65 4.44.78 2.82 2.79-1.08 1.34-3.1 1.68-5.33 1.91 1.44-1.2 1.33-3.71 2.51-4.7Z"
            />
          </g>
        </g>
      </g>
      <path data-part="flick" opacity="0" d="M20.48 11.25l.62-.71" />
      <circle
        data-part="drop"
        opacity="0"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        cx="20.91"
        cy="15.98"
        r="1"
      />
    </AnimatedIcon>
  );
}
