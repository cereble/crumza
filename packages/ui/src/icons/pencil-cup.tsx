import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pencil cup. */
export function PencilCupIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil-cup">
      <g data-part="pencil">
        <path
          data-fill="solid"
          d="M6.394 14.768L5.346 7.311Q5.261 6.707 5.51 6.106L6.872 3.148L8.996 5.616Q9.401 6.125 9.486 6.729L10.534 14.186Z"
        />
        <path data-fill="cutout" d="M6.224 7.379Q7.376 6.733 8.661 7.037" />
      </g>
      <g data-part="eraser">
        <path
          data-fill="solid"
          d="M13.436 14.021L15.089 6.245C15.376 4.895 16.048 4.568 17.476 4.871S19.386 5.748 19.099 7.097L17.446 14.874Z"
        />
        <path data-fill="cutout" d="M15.613 7.818L17.98 8.322" />
      </g>
      <g data-part="holder">
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M5.2 11.68Q12 12.38 18.8 11.68Q19.84 11.58 19.68 12.64L18.98 17.28C18.51 20.47 17.46 21.22 14.36 21.22H9.64C6.54 21.22 5.49 20.47 5.02 17.28L4.32 12.64Q4.16 11.58 5.2 11.68Z"
        />
        <path
          stroke="none"
          data-fill="cutout"
          d="M2.49 13.43C2.49 11.84 3.22 11.15 5.11 11.34Q12 12 18.89 11.34C20.78 11.15 21.51 11.84 21.51 13.43"
        />
      </g>
    </AnimatedIcon>
  );
}
