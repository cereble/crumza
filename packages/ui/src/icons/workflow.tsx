import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Workflow, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WorkflowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="workflow">
      <g data-part="spark">
        <path d="M12.6 15.6l-1-1.4M12.6 19.4l-1 1.4" />
      </g>
      <path data-part="wire" pathLength="1" d="M6.5 10v5a2.5 2.5 0 0 0 2.5 2.5h5" />
      <g data-part="a">
        <rect data-fill="solid" x="3" y="3" width="7" height="7" rx="2" />
      </g>
      <g data-part="b">
        <rect data-fill="solid" x="14" y="14" width="7" height="7" rx="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Workflow 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WorkflowIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="workflow-2">
      <g data-part="yes">
        <path d="M15.31 2.11L14.03 0.83" />
        <path d="M18.7 0.7L18.7 -1.1" />
        <path d="M22.09 2.11L23.37 0.83" />
        <path d="M23.5 5.5L25.3 5.5" />
        <path d="M22.09 8.89L23.37 10.17" />
      </g>
      <path d="M6.5 8v-.5a2 2 0 0 1 2-2H15M6.5 16v.5a2 2 0 0 0 2 2h7" />
      <g data-part="gate">
        <path data-fill="solid" d="M6.5 8l4 4-4 4-4-4z" />
      </g>
      <g data-part="ok">
        <circle data-fill="solid" cx="18" cy="5.5" r="3" />
      </g>
      <g data-part="no">
        <rect data-fill="solid" x="15.5" y="15.5" width="6" height="6" rx="1.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Workflow 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WorkflowIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="workflow-3">
      <g data-part="ring">
        <circle cx="18.5" cy="12" r="3.5" />
      </g>
      <g data-part="burst">
        <path d="M20.17 6.86L20.72 5.15" />
        <path d="M22.87 8.83L24.32 7.77" />
        <path d="M23.9 12L25.7 12" />
        <path d="M22.87 15.17L24.32 16.23" />
        <path d="M20.17 17.14L20.72 18.85" />
      </g>
      <path d="M8.5 6.5H10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5M12 12h3" />
      <g data-part="in-1">
        <rect data-fill="solid" x="2.5" y="3.5" width="6" height="6" rx="1.5" />
      </g>
      <g data-part="in-2">
        <rect data-fill="solid" x="2.5" y="14.5" width="6" height="6" rx="1.5" />
      </g>
      <g data-part="out">
        <circle data-fill="solid" cx="18.5" cy="12" r="3.5" />
      </g>
    </AnimatedIcon>
  );
}
