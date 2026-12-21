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
