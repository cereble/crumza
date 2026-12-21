import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Network. */
export function NetworkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="network">
      <g data-part="node">
        <path data-fill="ink" d="M12 12.25V8.8" />
        <path
          data-fill="solid"
          d="M12 2.58c2.14 0 3.07.93 3.07 3.07s-.93 3.07-3.07 3.07-3.07-.93-3.07-3.07.93-3.07 3.07-3.07Z"
        />
        <g data-part="relay" opacity="0">
          <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="5.65" r="1.18" />
        </g>
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M12 12.25c-.79 1.46-2.39 1.77-3.51 2.91" />
        <path
          data-fill="solid"
          d="M6.25 14.55c2.01 0 2.85.84 2.85 2.85s-.84 2.85-2.85 2.85-2.85-.84-2.85-2.85 .84-2.85 2.85-2.85Z"
        />
        <g data-part="source" opacity="0">
          <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.25" cy="17.4" r="1.11" />
        </g>
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M12 12.25c.79 1.46 2.39 1.77 3.51 2.91" />
        <path
          data-fill="solid"
          d="M17.75 14.55c2.01 0 2.85.84 2.85 2.85s-.84 2.85-2.85 2.85-2.85-.84-2.85-2.85 .84-2.85 2.85-2.85Z"
        />
        <g data-part="target" opacity="0">
          <circle data-fill="hole" fill="currentColor" stroke="none" cx="17.75" cy="17.4" r="1.11" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
