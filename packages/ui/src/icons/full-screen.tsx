import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Full screen. */
export function FullScreenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="full-screen">
      <g data-part="stand">
        <path data-fill="ink" d="M12 14.92V20.63M8.12 20.63H15.88" />
      </g>
      <g data-part="hinge">
        <g data-part="screen">
          <path
            data-fill="solid"
            fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
            d="M7.27 3.22H16.73C20.28 3.22 21.34 4.34 21.34 7.83V11.89C21.34 15.38 20.28 16.5 16.73 16.5H7.27C3.72 16.5 2.66 15.38 2.66 11.89V7.83C2.66 4.34 3.72 3.22 7.27 3.22Z"
          />
        </g>
        <g data-part="upper">
          <path data-fill="cutout" d="M13.85 6.65H15.68C17.21 6.65 17.76 7.18 17.76 8.73V10.56" />
          <g data-part="reach" opacity="0">
            <path data-fill="cutout" pathLength="1" d="M17.14 7.27l-3.81 3.81" />
          </g>
        </g>
        <g data-part="lower">
          <path data-fill="cutout" d="M10.15 13.07H8.32C6.79 13.07 6.24 12.54 6.24 10.99V9.16" />
          <g data-part="pull" opacity="0">
            <path data-fill="cutout" pathLength="1" d="M6.86 12.45l3.81-3.81" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
