import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Workflow. */
export function WorkflowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="workflow">
      <path data-fill="ink" d="M6.9 8.4V12a5.1 5.1 0 0 0 5.1 5.1h3.6" />
      <circle data-part="pulse" opacity="0" fill="currentColor" stroke="none" cx="6.9" cy="12" r="2.27" />
      <path
        data-part="send"
        data-fill="surface"
        d="M6.9 2.7c3.22 0 4.2.98 4.2 4.2s-.98 4.2-4.2 4.2-4.2-.98-4.2-4.2.98-4.2 4.2-4.2Z"
      />
      <path
        data-part="receive"
        data-fill="surface"
        d="M17.1 12.9c3.22 0 4.2.98 4.2 4.2s-.98 4.2-4.2 4.2-4.2-.98-4.2-4.2.98-4.2 4.2-4.2Z"
      />
      <path data-part="complete" opacity="0" data-fill="cutout" d="M15.69 17.21l.77.78q.32.32.62-.03l1.43-1.74" />
    </AnimatedIcon>
  );
}

/** Decision. */
export function WorkflowIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="workflow-2">
      <g data-part="decision">
        <path
          data-fill="solid"
          d="M6.2 8.18C6.94 8.18 7.52 8.79 8.52 9.79C9.5 10.77 10.02 11.29 10.02 12C10.02 12.71 9.5 13.23 8.52 14.21C7.52 15.21 6.94 15.82 6.2 15.82C5.46 15.82 4.88 15.21 3.88 14.21C2.9 13.23 2.38 12.71 2.38 12C2.38 11.29 2.9 10.77 3.88 9.79C4.88 8.79 5.46 8.18 6.2 8.18Z"
        />
        <g data-part="upper">
          <path d="M6.2 8.18C6.2 6.32 7.11 5.62 9.18 5.62H15.04" />
          <circle data-fill="solid" cx="18.12" cy="5.62" r="3.08" />
          <circle
            data-part="choice"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            cx="18.12"
            cy="5.62"
            r="1.09"
          />
        </g>
        <g data-part="lower">
          <path d="M6.2 15.82C6.2 17.68 7.11 18.38 9.18 18.38H15.04" />
          <path
            data-fill="solid"
            d="M18.12 15.3C20.46 15.3 21.2 16.04 21.2 18.38C21.2 20.72 20.46 21.46 18.12 21.46C15.78 21.46 15.04 20.72 15.04 18.38C15.04 16.04 15.78 15.3 18.12 15.3Z"
          />
          <path
            data-part="preview"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            d="M18.12 17.32C18.98 17.32 19.18 17.52 19.18 18.38C19.18 19.24 18.98 19.44 18.12 19.44C17.26 19.44 17.06 19.24 17.06 18.38C17.06 17.52 17.26 17.32 18.12 17.32Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Merge flow. */
export function WorkflowIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="workflow-3">
      <g data-part="joint">
        <g data-part="upper">
          <path d="M11.72 12V9.77C11.72 6.76 11.03 5.92 8.6 5.92" />
          <path
            data-fill="solid"
            d="M5.62 2.94C7.91 2.94 8.6 3.63 8.6 5.92C8.6 8.21 7.91 8.9 5.62 8.9C3.33 8.9 2.64 8.21 2.64 5.92C2.64 3.63 3.33 2.94 5.62 2.94Z"
          />
          <circle
            data-part="first"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            cx="5.62"
            cy="5.92"
            r="1.04"
          />
        </g>
        <g data-part="lower">
          <path d="M11.72 12V14.23C11.72 17.24 11.03 18.08 8.6 18.08" />
          <path
            data-fill="solid"
            d="M5.62 15.1C7.91 15.1 8.6 15.79 8.6 18.08C8.6 20.37 7.91 21.06 5.62 21.06C3.33 21.06 2.64 20.37 2.64 18.08C2.64 15.79 3.33 15.1 5.62 15.1Z"
          />
          <circle
            data-part="second"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            cx="5.62"
            cy="18.08"
            r="1.04"
          />
        </g>
        <g data-part="output">
          <path d="M11.72 12H14.85" />
          <circle data-fill="solid" cx="18.32" cy="12" r="3.47" />
          <path
            data-part="merged"
            opacity="0"
            fill="currentColor"
            stroke="none"
            data-fill="hole"
            d="M18.32 10.32C18.66 10.32 20 11.66 20 12C20 12.34 18.66 13.68 18.32 13.68C17.98 13.68 16.64 12.34 16.64 12C16.64 11.66 17.98 10.32 18.32 10.32Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
