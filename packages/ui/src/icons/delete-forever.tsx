import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Delete forever. */
export function DeleteForeverIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="delete-forever">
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
