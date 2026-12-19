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

/** Neural network. */
export function BrainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brain-2">
      <g data-part="cortex">
        <path
          data-fill="solid"
          d="M12 6.4C12 2.12 6.17 1.81 5.43 6.79C2.18 7.43 1.57 11.94 4.09 13.88C2.88 16.3 4.67 19.16 7.27 18.83C8.29 21.97 12 21.41 12 18.08V6.4Z"
        />
        <path d="M5.43 6.79Q5.54 7.877 5.78 8.42M4.09 13.88Q4.84 14.52 5.63 14.43" />
        <path data-fill="cutout" d="M5.78 8.42Q6.35 9.71 8.09 9.77M5.63 14.43Q7.21 14.25 8.18 15.67" />
      </g>
      <g data-part="upper">
        <path d="M12 7.75H13.73Q14.71 7.75 15.4 7.06L16.43 6.03" />
        <circle data-fill="solid" cx="17.88" cy="4.58" r="2.05" />
      </g>
      <g data-part="middle">
        <path d="M12 12H17.67" />
        <circle data-fill="solid" cx="19.72" cy="12" r="2.05" />
      </g>
      <g data-part="lower">
        <path d="M12 16.25H13.73Q14.71 16.25 15.4 16.94L16.43 17.97" />
        <circle data-fill="solid" cx="17.88" cy="19.42" r="2.05" />
      </g>
    </AnimatedIcon>
  );
}

/** Thinking. */
export function BrainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brain-3">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M6.58 19.24V17.78C6.58 16.05 3.22 15.19 3.22 10.23C3.22 5.87 6.31 2.79 10.82 2.79C15.98 2.79 17.64 6.07 18.46 9.06C18.78 10.24 20.56 11.67 20.56 12.46C20.56 13.17 20.03 13.35 19.24 13.48Q18.69 13.57 18.62 14.11L18.53 14.79C18.27 16.8 17.49 17.33 15.82 17.33H15.18Q14.18 17.33 14.18 18.33V19.24C14.18 20.7 13.75 21.13 12.29 21.13H8.47C7.01 21.13 6.58 20.7 6.58 19.24Z"
        />
        <circle data-part="left" data-fill="hole" stroke="none" fill="currentColor" cx="7.2" cy="9.8" r="1.17" />
        <circle data-part="centre" data-fill="hole" stroke="none" fill="currentColor" cx="10.85" cy="9.8" r="1.17" />
        <circle data-part="right" data-fill="hole" stroke="none" fill="currentColor" cx="14.5" cy="9.8" r="1.17" />
        <path
          data-part="idea"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M10.4 5.91C10.61 5.39 11.09 5.39 11.3 5.91C12.22 8.15 12.5 8.43 14.74 9.35C15.26 9.56 15.26 10.04 14.74 10.25C12.5 11.17 12.22 11.45 11.3 13.69C11.09 14.21 10.61 14.21 10.4 13.69C9.48 11.45 9.2 11.17 6.96 10.25C6.44 10.04 6.44 9.56 6.96 9.35C9.2 8.43 9.48 8.15 10.4 5.91Z"
        />
      </g>
      <path
        data-part="glint"
        opacity="0"
        stroke="none"
        fill="currentColor"
        d="M19.94 2.02C20.05 1.75 20.29 1.75 20.4 2.02C20.87 3.16 21.01 3.3 22.15 3.77C22.42 3.88 22.42 4.12 22.15 4.23C21.01 4.7 20.87 4.84 20.4 5.98C20.29 6.25 20.05 6.25 19.94 5.98C19.47 4.84 19.33 4.7 18.19 4.23C17.92 4.12 17.92 3.88 18.19 3.77C19.33 3.3 19.47 3.16 19.94 2.02Z"
      />
    </AnimatedIcon>
  );
}
