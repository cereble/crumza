import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Blocks, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BlocksIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks">
      <g data-part="click">
        <path d="M11.5 1.5V-.5M9.6 1.8 8.6.2M22.5 12.5h2M22.2 14.4l1.6 1" />
      </g>
      <g data-part="base">
        <path
          data-fill="solid"
          d="M3 4.5A1.5 1.5 0 0 1 4.5 3h4A1.5 1.5 0 0 1 10 4.5V14h9.5a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5z"
        />
        <path data-fill="cutout" d="M3 14h7v7" />
      </g>
      <g data-part="block">
        <rect data-fill="solid" x="14" y="3" width="7" height="7" rx="1.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Blocks 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BlocksIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks-2">
      <g data-part="thud">
        <path d="M1.5 20.5H-.8M22.5 20.5h2.3" />
      </g>
      <g data-part="pip-1">
        <path d="M6.96 3.16L5.8 1.78" />
        <path d="M8.5 2.6L8.5 0.8" />
        <path d="M10.04 3.16L11.2 1.78" />
      </g>
      <g data-part="pip-2">
        <path d="M13.96 3.16L12.8 1.78" />
        <path d="M15.5 2.6L15.5 0.8" />
        <path d="M17.04 3.16L18.2 1.78" />
      </g>
      <g data-part="brick">
        <g data-part="s1">
          <path data-fill="solid" d="M6 9V6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3" />
        </g>
        <g data-part="s2">
          <path data-fill="solid" d="M13 9V6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3" />
        </g>
        <rect data-fill="solid" x="3" y="9" width="18" height="10.5" rx="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Blocks 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BlocksIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="blocks-3">
      <g data-part="clack">
        <path d="M11.31 12.52L10.05 10.71" />
        <path d="M12 12.3L12 10.1" />
        <path d="M12.69 12.52L13.95 10.71" />
      </g>
      <g data-part="dust">
        <path d="M6.5 10.5 4.6 9.3M17.5 10.5l1.9-1.2" />
      </g>
      <g data-part="b1">
        <rect data-fill="solid" x="2.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
      </g>
      <g data-part="b2">
        <rect data-fill="solid" x="14" y="13.5" width="7.5" height="7.5" rx="1.5" />
      </g>
      <g data-part="top">
        <g data-part="twirl">
          <rect data-fill="solid" x="8.25" y="2.5" width="7.5" height="7.5" rx="1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
