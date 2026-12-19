import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** CPU. */
export function CpuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu">
      <path data-part="west" data-fill="ink" d="M2.52 9.05H3.9M2.52 14.95H3.9" />
      <path data-part="north" data-fill="ink" d="M9.05 2.52V3.9M14.95 2.52V3.9" />
      <path data-part="east" data-fill="ink" d="M21.48 9.05H20.1M21.48 14.95H20.1" />
      <path data-part="south" data-fill="ink" d="M9.05 21.48V20.1M14.95 21.48V20.1" />
      <path
        data-part="housing"
        data-fill="solid"
        d="M8.75 5H15.25C18.044 5 19 5.956 19 8.75V15.25C19 18.044 18.044 19 15.25 19H8.75C5.956 19 5 18.044 5 15.25V8.75C5 5.956 5.956 5 8.75 5Z"
      />
      <path
        data-part="die"
        data-fill="hole"
        d="M11.2 9.55h1.6q1.65 0 1.65 1.65v1.6q0 1.65-1.65 1.65h-1.6q-1.65 0-1.65-1.65v-1.6q0-1.65 1.65-1.65Z"
      />
    </AnimatedIcon>
  );
}

/** Processor. */
export function CpuIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu-2">
      <g data-part="package">
        <path
          data-fill="ink"
          d="M6.7 3.8V6.55M12 3.8V6.55M17.3 3.8V6.55M6.7 17.45V20.2M12 17.45V20.2M17.3 17.45V20.2"
        />
        <path
          data-fill="solid"
          d="M6.25 6.9H17.75C20.25 6.9 21 7.85 21 10.35V13.65C21 16.15 20.25 17.1 17.75 17.1H6.25C4 17.1 3 16.22 3 14.55C3 13.79 3.4 13.73 3.95 13.44Q4.85 12.97 4.85 12T3.95 10.56C3.4 10.27 3 10.21 3 9.45C3 7.78 4 6.9 6.25 6.9Z"
        />
      </g>
      <path data-part="bar" data-fill="cutout" d="M8.4 12h3.7" />
      <path
        data-part="bit"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M15.525 12a1.225 1.225 0 1 0 2.45 0a1.225 1.225 0 1 0-2.45 0Z"
      />
    </AnimatedIcon>
  );
}

/** Chip pins. */
export function CpuIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu-3">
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
