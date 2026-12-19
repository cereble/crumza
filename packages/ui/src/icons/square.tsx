import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Square. */
export function SquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="square">
      <path
        data-part="rest"
        data-fill="solid"
        d="M8.98 3.85H15.02C18.9 3.85 20.15 5.1 20.15 8.98V15.02C20.15 18.9 18.9 20.15 15.02 20.15H8.98C5.1 20.15 3.85 18.9 3.85 15.02V8.98C3.85 5.1 5.1 3.85 8.98 3.85Z"
      />
      <g data-part="nw" opacity="0">
        <path
          data-fill="solid"
          stroke="none"
          d="M3.85 12.97L11.09 12.97C12.54 12.97 12.97 12.54 12.97 11.09L12.97 3.85L8.98 3.85C5.1 3.85 3.85 5.1 3.85 8.98Z"
        />
        <path d="M3.85 12.12L3.85 8.98C3.85 5.1 5.1 3.85 8.98 3.85L12.12 3.85" />
      </g>
      <g data-part="ne" opacity="0">
        <path
          data-fill="solid"
          stroke="none"
          d="M20.15 12.97L12.91 12.97C11.46 12.97 11.03 12.54 11.03 11.09L11.03 3.85L15.02 3.85C18.9 3.85 20.15 5.1 20.15 8.98Z"
        />
        <path d="M20.15 12.12L20.15 8.98C20.15 5.1 18.9 3.85 15.02 3.85L11.88 3.85" />
      </g>
      <g data-part="se" opacity="0">
        <path
          data-fill="solid"
          stroke="none"
          d="M20.15 11.03L12.91 11.03C11.46 11.03 11.03 11.46 11.03 12.91L11.03 20.15L15.02 20.15C18.9 20.15 20.15 18.9 20.15 15.02Z"
        />
        <path d="M20.15 11.88L20.15 15.02C20.15 18.9 18.9 20.15 15.02 20.15L11.88 20.15" />
      </g>
      <g data-part="sw" opacity="0">
        <path
          data-fill="solid"
          stroke="none"
          d="M3.85 11.03L11.09 11.03C12.54 11.03 12.97 11.46 12.97 12.91L12.97 20.15L8.98 20.15C5.1 20.15 3.85 18.9 3.85 15.02Z"
        />
        <path d="M3.85 11.88L3.85 15.02C3.85 18.9 5.1 20.15 8.98 20.15L12.12 20.15" />
      </g>
    </AnimatedIcon>
  );
}
