import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Brush. */
export function BrushIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brush">
      <path
        data-part="swatch"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M3 21.39C3 20.51 3.43 20.2 4.22 20.2H14C14.95 20.2 15.41 20.49 15.41 21.25C15.41 22.16 14.87 22.4 13.67 22.4H11.11C9.77 22.4 9.21 22.82 7.75 22.82H4.56C3.43 22.82 3 22.43 3 21.39Z"
      />
      <path
        data-part="edge"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M9.56 20.2H14.09C14.89 20.2 15.37 20.45 15.37 21.21C15.37 22.08 14.94 22.4 13.67 22.4H9.56C8.72 22.4 8.4 22.08 8.4 21.21C8.4 20.45 8.76 20.2 9.56 20.2Z"
      />
      <g data-part="paddle">
        <path
          data-fill="solid"
          d="M9.87 9.15L9.66 6.19C9.51 4.63 10.17 4.08 12 4.08S14.49 4.63 14.34 6.19L14.13 9.15H15.31C17.91 9.15 18.62 9.93 18.62 12.22V17.46C18.62 19.54 17.91 20.07 15.93 20.07H8.07C6.09 20.07 5.38 19.54 5.38 17.46V12.22C5.38 9.93 6.09 9.15 8.69 9.15Z"
        />
        <path data-fill="cutout" d="M5.38 13.07H18.62M9.54 20.07V16.45M14.46 20.07V17.52" />
        <path
          data-fill="cutout"
          stroke="none"
          strokeLinecap="butt"
          d="M4.48 13.07H5.38M18.62 13.07H19.52M9.54 20.07V20.94M14.46 20.07V20.94"
        />
      </g>
    </AnimatedIcon>
  );
}
