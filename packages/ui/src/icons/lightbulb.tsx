import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lightbulb. */
export function LightbulbIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb">
      <g data-part="bulb">
        <path
          data-fill="solid"
          d="M12 2.86C16.29 2.86 18.9 5.43 18.9 9.29C18.9 12.56 16.76 13.49 15.78 15.73C15.36 16.69 14.99 16.86 13.32 16.86H10.68C9.01 16.86 8.64 16.69 8.22 15.73C7.24 13.49 5.1 12.56 5.1 9.29C5.1 5.43 7.71 2.86 12 2.86Z"
        />
        <path data-fill="cutout" d="M12 12.59V16.65" />
        <path data-fill="hole" stroke="none" d="M11.15 16.38H12.85V17.95H11.15Z" />
        <path data-fill="ink" d="M9.71 20.32Q12 21.02 14.29 20.32" />
      </g>
      <path data-part="left" data-fill="cutout" d="M12 12.59Q10.78 11.81 9.78 10.91" />
      <path data-part="right" data-fill="cutout" d="M12 12.59Q13.22 11.81 14.22 10.91" />
      <path data-part="glint" data-fill="cutout" d="M9.19 7.58C9.7 6.77 10.49 6.36 11.6 6.26" />
    </AnimatedIcon>
  );
}

/** Idea. */
export function LightbulbIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb-2">
      <g data-part="bulb">
        <path
          data-fill="solid"
          d="M12 6.98C15.06 6.98 17.03 8.93 17.03 11.7C17.03 14.53 15.16 15.08 14.66 17.09C14.47 17.85 14.05 18.05 13.14 18.05H10.86C9.95 18.05 9.53 17.85 9.34 17.09C8.84 15.08 6.97 14.53 6.97 11.7C6.97 8.93 8.94 6.98 12 6.98Z"
        />
        <path d="M10.12 21.08Q12 21.81 13.88 21.08" />
      </g>
      <g data-part="arc">
        <path data-fill="cutout" d="M10.46 11.99C10.46 10.97 11.1 10.38 12.1 10.39" />
      </g>
      <g data-part="left">
        <path d="M4.05 12.68L2.25 12.90" />
      </g>
      <g data-part="upper-left">
        <path d="M6.05 6.34L4.70 5.13" />
      </g>
      <g data-part="top">
        <path d="M12 3.69L12 1.88" />
      </g>
      <g data-part="upper-right">
        <path d="M17.95 6.34L19.30 5.13" />
      </g>
      <g data-part="right">
        <path d="M19.95 12.68L21.75 12.90" />
      </g>
    </AnimatedIcon>
  );
}

/** Lamp. */
export function LightbulbIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lightbulb-3">
      <g data-part="cord">
        <path d="M12 1.95V5.65" />
        <path data-fill="solid" d="M8.8 13.5C8.8 15.61 9.99 16.94 12 16.94S15.2 15.61 15.2 13.5Z" />
        <path
          data-fill="solid"
          d="M12 5.65C7.56 5.65 4.8 8.82 4.8 12.1C4.8 13.1 5.28 13.5 6.42 13.5H17.58C18.72 13.5 19.2 13.1 19.2 12.1C19.2 8.82 16.44 5.65 12 5.65Z"
        />
        <path data-fill="cutout" d="M10.29 13.5H13.71" />
      </g>
      <g data-part="sheen">
        <path data-fill="cutout" d="M8.8 10.22C9.26 9.56 9.94 9.12 10.77 8.98" />
      </g>
      <g data-part="west">
        <path d="M7.49 17.85L6.08 19.23" />
      </g>
      <g data-part="south">
        <path d="M12 19.98V22.03" />
      </g>
      <g data-part="east">
        <path d="M16.51 17.85L17.92 19.23" />
      </g>
    </AnimatedIcon>
  );
}
