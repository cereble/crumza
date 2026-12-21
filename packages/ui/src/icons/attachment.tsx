import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Attachment. */
export function AttachmentIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="attachment">
      <g data-part="link">
        <g data-part="arch">
          <path data-fill="ink" d="M7.969 7.969L4.151 11.788C2.298 13.640 2.525 15.606 4.116 17.197" />
        </g>
        <g data-part="spine">
          <path data-fill="ink" d="M4.116 17.197L6.803 19.884" />
        </g>
        <g data-part="base">
          <path data-fill="ink" d="M6.803 19.884C8.394 21.475 10.360 21.702 12.212 19.849L16.031 16.031" />
          <g data-part="tip">
            <path data-fill="ink" d="M16.031 16.031L19.814 12.247" />
          </g>
        </g>
        <g data-part="hook">
          <path
            data-fill="ink"
            d="M7.969 7.969L11.965 3.974C13.732 2.207 15.571 2.207 17.339 3.974C19.106 5.742 19.106 7.581 17.339 9.348L13.344 13.344"
          />
        </g>
        <g data-part="bridge">
          <path data-fill="ink" d="M7.807 13.506L13.541 7.772" />
          <g data-part="bend">
            <path
              data-fill="ink"
              d="M13.344 13.344L10.494 16.193C9.610 17.077 8.691 17.077 7.807 16.193C6.923 15.309 6.923 14.390 7.807 13.506"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
