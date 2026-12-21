import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Approval mark. */
export function ApprovalMarkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="approval-mark">
      <path
        data-part="guard"
        data-fill="solid"
        d="M3.08 9.04C3.08 6.44 3.24 5.36 5.61 5.01C8.34 4.61 9.2 3.1 10.82 3.1S13.3 4.61 16.03 5.01C18.4 5.36 18.56 6.44 18.56 9.04C18.56 14.41 17.21 17.02 12.54 20.31Q10.82 21.55 9.1 20.31C4.43 17.02 3.08 14.41 3.08 9.04Z"
      />
      <g data-part="tick">
        <path
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M5.81 13.17A2.19 2.19 0 0 1 8.91 10.07L10.66 11.82 14.55 7.93A2.19 2.19 0 0 1 17.65 11.03L12.21 16.47A2.19 2.19 0 0 1 9.11 16.47Z"
        />
        <path
          data-part="channel"
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M14.44 8.04 19.1 3.38A2.19 2.19 0 0 1 22.2 6.48L17.54 11.14A2.19 2.19 0 0 1 14.44 8.04Z"
        />
        <path d="M7.36 11.62 10.17 14.43Q10.66 14.92 11.15 14.43L16.1 9.48" />
        <path data-part="tip" d="M15.99 9.59 20.65 4.93" />
      </g>
    </AnimatedIcon>
  );
}
