import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Brain. */
export function BrainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brain">
      <g data-part="cortex">
        <path
          data-fill="solid"
          d="M12 6.4C12 2.12 6.17 1.81 5.43 6.79C2.18 7.43 1.57 11.94 4.09 13.88C2.88 16.3 4.67 19.16 7.27 18.83C8.29 21.97 12 21.41 12 18.08C12 21.41 15.71 21.97 16.73 18.83C19.33 19.16 21.12 16.3 19.91 13.88C22.43 11.94 21.82 7.43 18.57 6.79C17.83 1.81 12 2.12 12 6.4Z"
        />
        <path data-fill="cutout" d="M12 6.4V18.08" />
      </g>
      <g data-part="north-west">
        <path d="M5.43 6.79Q5.54 7.877 5.78 8.42" />
        <path data-fill="cutout" d="M5.78 8.42Q6.35 9.71 8.09 9.77" />
      </g>
      <g data-part="south-west">
        <path d="M4.09 13.88Q4.84 14.52 5.63 14.43" />
        <path data-fill="cutout" d="M5.63 14.43Q7.21 14.25 8.18 15.67" />
      </g>
      <g data-part="north-east">
        <path d="M18.57 6.79Q18.46 7.877 18.22 8.42" />
        <path data-fill="cutout" d="M18.22 8.42Q17.65 9.71 15.91 9.77" />
      </g>
      <g data-part="south-east">
        <path d="M19.91 13.88Q19.16 14.52 18.37 14.43" />
        <path data-fill="cutout" d="M18.37 14.43Q16.79 14.25 15.82 15.67" />
      </g>
    </AnimatedIcon>
  );
}
