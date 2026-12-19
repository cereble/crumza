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

/** Roller. */
export function BrushIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brush-2">
      <path
        data-part="coat"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M3.59 7H15.85V9.26C15.85 10.56 15.35 11 14.11 11H9.6C7.87 11 7.76 12.14 7.37 13.29C7.11 14.04 6.66 14.38 5.69 14.38C4.35 14.38 3.59 13.61 3.59 11.98Z"
      />
      <path
        data-part="drop"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M4.18 15.13C4.18 14.33 4.88 13.16 5.41 13.16S6.64 14.33 6.64 15.13C6.64 16 6.16 16.41 5.41 16.41S4.18 16 4.18 15.13Z"
      />
      <g data-part="tool">
        <g data-part="arm">
          <path d="M16.89 6.31H18.38C20.42 6.31 21.13 7.03 21.13 9.03V10.76C21.13 12.84 20.38 13.57 18.29 13.57H13.59C11.93 13.57 11.32 14.2 11.32 15.83" />
          <g data-part="grip">
            <path
              data-fill="solid"
              d="M11.32 15.83C13.06 15.83 13.56 16.4 13.54 18.1L13.49 19.49C13.44 21.08 12.87 21.61 11.32 21.61C9.77 21.61 9.2 21.08 9.15 19.49L9.1 18.1C9.08 16.4 9.58 15.83 11.32 15.83Z"
            />
          </g>
        </g>
      </g>
      <g data-part="roller">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M6.09 3.21H13.6C16.01 3.21 16.89 3.98 16.89 6.31C16.89 8.64 16.01 9.41 13.6 9.41H6.09C3.68 9.41 2.8 8.64 2.8 6.31C2.8 3.98 3.68 3.21 6.09 3.21Z"
        />
        <path data-fill="cutout" d="M6.31 6.31h3.63" />
      </g>
    </AnimatedIcon>
  );
}

/** Paint can. */
export function BrushIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brush-3">
      <path
        data-part="stirrer"
        data-fill="solid"
        d="M10.75 12.58L15.83 4.42C16.71 3.05 17.69 2.61 19.06 3.58C20.49 4.5 20.27 5.37 19.21 6.62L12.83 14.04Z"
      />
      <g data-part="bucket">
        <path
          data-fill="surface"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M4.71 9.57H19.29L18.94 16.98C18.81 20.22 17.76 21.15 14.49 21.15H9.51C6.24 21.15 5.19 20.22 5.06 16.98Z"
        />
        <path d="M3.27 9.57H20.73" />
      </g>
      <g data-part="paint">
        <path
          data-fill="cutout"
          d="M4.91 12.79H6.5C7.67 12.79 7.92 13.26 7.92 14.74V15.04C7.92 16.41 8.43 17.11 9.85 17.11S11.86 16.58 11.86 14.76V14.21C11.86 12.97 12.37 12.68 13.61 12.68C15.28 12.68 15.04 14.5 16.85 14.5H19.09"
        />
        <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M3.48 12.79H4.95M19.04 14.5H20.51" />
      </g>
    </AnimatedIcon>
  );
}
