import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trash. */
export function TrashIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash">
      <g data-part="flight" opacity="0">
        <path
          data-part="scrap"
          stroke="none"
          data-fill="always"
          d="M2.13 6.21Q2.04 5.89 2.31 5.79L3.01 5.55Q3.25 5.46 3.57 5.6L4.26 5.85Q4.47 5.95 4.69 5.84L4.96 5.75Q5.25 5.67 5.23 6.02L5.1 7.41Q5.09 7.6 4.89 7.67L4.37 7.87Q4.21 7.94 4 7.86L3.2 7.59Q3.02 7.52 2.81 7.59L2.67 7.63Q2.42 7.71 2.38 7.44Z"
        />
      </g>
      <g data-part="bin">
        <path
          data-fill="surface"
          d="M5.18 7.97H18.82L18.23 16.39C18.01 19.56 16.87 20.62 13.58 20.62H10.42C7.13 20.62 5.99 19.56 5.77 16.39Z"
        />
        <path data-fill="cutout" d="M9.62 11.52L9.88 16.98M14.38 11.52L14.12 16.98" />
        <g data-part="lid">
          <path d="M8.75 7.97V6.99C8.75 4.86 9.58 4.16 11.56 4.16H12.44C14.42 4.16 15.25 4.86 15.25 6.99V7.97" />
          <path data-fill="ink" d="M3.4 7.97H20.6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bin. */
export function TrashIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash-2">
      <g data-part="flight" opacity="0">
        <g data-part="paper">
          <path
            data-fill="always"
            stroke="none"
            d="M19.06 2.29Q19.17 1.91 19.64 1.72L20.54 1.32Q21.14 1.06 21.67 1.52L22.37 2.14Q22.81 2.51 22.7 3.2L22.55 4.14Q22.45 4.74 21.66 4.93L20.83 5.1Q20.23 5.21 19.76 4.8L19.15 4.24Q18.67 3.82 18.82 3.2Z"
          />
        </g>
      </g>
      <g data-part="bin">
        <path
          data-fill="surface"
          d="M4.46 5.07L5.69 15.63C6.08 18.97 7.26 19.86 10.61 19.86H13.39C16.74 19.86 17.92 18.97 18.31 15.63L19.54 5.07"
        />
        <path d="M3.13 4.87C7.48 5.5 16.52 5.5 20.87 4.87" />
        <path data-fill="cutout" d="M8.35 9.48L8.98 15.52M12 9.51V15.58M15.65 9.48L15.02 15.52" />
      </g>
    </AnimatedIcon>
  );
}

/** Delete forever. */
export function TrashIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash-3">
      <g data-part="can">
        <path
          data-fill="solid"
          d="M5.16 6.92H17.61Q18.84 6.92 18.76 8.14L18.25 16.52C18.06 19.63 16.68 20.96 13.17 20.96H10.83C7.32 20.96 5.94 19.63 5.75 16.52Z"
        />
        <g data-part="left">
          <path data-fill="cutout" d="M9.78 11.38L14.22 15.82" />
        </g>
        <g data-part="right">
          <path data-fill="cutout" d="M14.22 11.38L9.78 15.82" />
        </g>
        <g data-part="lid">
          <path d="M8.51 6.92V6.15C8.51 4.01 9.28 3.23 11.41 3.23H12.59C14.72 3.23 15.49 4.01 15.49 6.15V6.92" />
          <path data-fill="ink" d="M3.35 6.92H20.65" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
