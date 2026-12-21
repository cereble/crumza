import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chip pins. */
export function ChipPinsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chip-pins">
      <path d="M6.68 10.08H4.79Q3.85 10.08 3.85 9.14V7.32M6.68 13.92H4.79Q3.85 13.92 3.85 14.86V16.68M17.32 10.08H19.21Q20.15 10.08 20.15 9.14V7.32M17.32 13.92H19.21Q20.15 13.92 20.15 14.86V16.68" />
      <g data-part="north-west">
        <path d="M3.85 6.19V8.07" />
        <path
          data-fill="solid"
          d="M3.6 3.05h.5q1.32 0 1.32 1.32v.5q0 1.32-1.32 1.32h-.5q-1.32 0-1.32-1.32v-.5q0-1.32 1.32-1.32Z"
        />
      </g>
      <g data-part="south-west">
        <path d="M3.85 17.81V15.93" />
        <path
          data-fill="solid"
          d="M3.6 17.81h.5q1.32 0 1.32 1.32v.5q0 1.32-1.32 1.32h-.5q-1.32 0-1.32-1.32v-.5q0-1.32 1.32-1.32Z"
        />
      </g>
      <g data-part="north-east">
        <path d="M20.15 6.19V8.07" />
        <path
          data-fill="solid"
          d="M19.9 3.05h.5q1.32 0 1.32 1.32v.5q0 1.32-1.32 1.32h-.5q-1.32 0-1.32-1.32v-.5q0-1.32 1.32-1.32Z"
        />
      </g>
      <g data-part="south-east">
        <path d="M20.15 17.81V15.93" />
        <path
          data-fill="solid"
          d="M19.9 17.81h.5q1.32 0 1.32 1.32v.5q0 1.32-1.32 1.32h-.5q-1.32 0-1.32-1.32v-.5q0-1.32 1.32-1.32Z"
        />
      </g>
      <g data-part="contacts">
        <path d="M12 5.32V7.8M12 18.68V16.2" />
        <path
          data-fill="solid"
          d="M11.75 2.18h.5q1.32 0 1.32 1.32v.5q0 1.32-1.32 1.32h-.5q-1.32 0-1.32-1.32v-.5q0-1.32 1.32-1.32Z"
        />
        <path
          data-fill="solid"
          d="M11.75 18.68h.5q1.32 0 1.32 1.32v.5q0 1.32-1.32 1.32h-.5q-1.32 0-1.32-1.32v-.5q0-1.32 1.32-1.32Z"
        />
      </g>
      <path
        data-fill="solid"
        d="M9.8 7.95H14.2C16.3 7.95 17 8.65 17 10.75V13.25C17 15.35 16.3 16.05 14.2 16.05H9.8C7.7 16.05 7 15.35 7 13.25V10.75C7 8.65 7.7 7.95 9.8 7.95Z"
      />
      <path
        data-part="die"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M11.45 10.45h1.1q1 0 1 1v1.1q0 1-1 1h-1.1q-1 0-1-1v-1.1q0-1 1-1Z"
      />
    </AnimatedIcon>
  );
}
