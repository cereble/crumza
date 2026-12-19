import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Maximize. */
export function MaximizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize">
      <g data-part="frame" strokeDasharray="15.1 9.9" strokeDashoffset="-4.95">
        <path
          data-fill="ink"
          pathLength="100"
          d="M12 3.24H7.71C4.32 3.24 3.24 4.32 3.24 7.71V16.29C3.24 19.68 4.32 20.76 7.71 20.76H16.29C19.68 20.76 20.76 19.68 20.76 16.29V7.71C20.76 4.32 19.68 3.24 16.29 3.24Z"
        />
      </g>
      <g data-part="buttons" opacity="0">
        <path d="M6.96 6.73h.06M10.37 6.73h.06" />
      </g>
      <g data-part="toolbar" opacity="0">
        <path d="M3.81 10.34H20.19" />
      </g>
    </AnimatedIcon>
  );
}

/** Full screen. */
export function MaximizeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize-2">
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

/** Zoom outwards. */
export function MaximizeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize-3">
      <g data-part="upper">
        <path d="M14.09 3.36H17.07C19.74 3.36 20.64 4.26 20.64 6.93V9.91" />
        <path
          data-fill="solid"
          stroke="none"
          d="M13.49 3.96L20.04 10.51L20.64 9.91V6.93C20.64 4.26 19.74 3.36 17.07 3.36H14.09Z"
        />
        <g data-part="reach">
          <path data-fill="ink" pathLength="1" d="M19.51 4.49l-5.86 5.86" />
        </g>
      </g>
      <g data-part="lower">
        <path d="M9.91 20.64H6.93C4.26 20.64 3.36 19.74 3.36 17.07V14.09" />
        <path
          data-fill="solid"
          stroke="none"
          d="M10.51 20.04L3.96 13.49L3.36 14.09V17.07C3.36 19.74 4.26 20.64 6.93 20.64H9.91Z"
        />
        <g data-part="pull">
          <path data-fill="ink" pathLength="1" d="M4.49 19.51l5.86-5.86" />
        </g>
      </g>
      <g data-part="tile" opacity="0">
        <path
          data-fill="solid"
          d="M10.71 7.26H13.29C15.93 7.26 16.74 8.07 16.74 10.71V13.29C16.74 15.93 15.93 16.74 13.29 16.74H10.71C8.07 16.74 7.26 15.93 7.26 13.29V10.71C7.26 8.07 8.07 7.26 10.71 7.26Z"
        />
      </g>
    </AnimatedIcon>
  );
}
