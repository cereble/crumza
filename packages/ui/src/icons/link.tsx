import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Link, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LinkIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link">
      <g data-part="link-a">
        <path d="M10 13.5a4 4 0 0 0 6 .4l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.4 1.4" />
      </g>
      <g data-part="link-b">
        <path d="M14 10.5a4 4 0 0 0-6-.4l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.4-1.4" />
      </g>
      <g data-part="spark">
        <path d="M10.30 10.30L9.03 9.03" />
        <path d="M13.70 10.30L14.97 9.03" />
        <path d="M13.70 13.70L14.97 14.97" />
        <path d="M10.30 13.70L9.03 14.97" />
      </g>
    </AnimatedIcon>
  );
}

/** Link 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LinkIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link-2">
      <g data-part="spark">
        <path d="M9.46 6.56L8.37 4.21" />
        <path d="M12 6L12 3.4" />
        <path d="M14.54 6.56L15.63 4.21" />
        <path d="M14.54 17.44L15.63 19.79" />
        <path d="M12 18L12 20.6" />
        <path d="M9.46 17.44L8.37 19.79" />
      </g>
      <g data-part="pair">
        <g data-part="a">
          <rect x="2.5" y="8.5" width="11" height="7" rx="3.5" />
        </g>
        <g data-part="b">
          <rect x="10.5" y="8.5" width="11" height="7" rx="3.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Link 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LinkIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="link-3">
      <g data-part="zap">
        <path d="M12 5.5V3M9 6.3 7.8 4.2M15 6.3l1.2-2.1M12 18.5V21M9 17.7l-1.2 2.1M15 17.7l1.2 2.1" />
      </g>
      <g data-part="all">
        <g data-part="left">
          <path d="M9 17H7A5 5 0 0 1 7 7h2" />
        </g>
        <g data-part="right">
          <path d="M15 7h2a5 5 0 0 1 0 10h-2" />
        </g>
        <path data-part="bar" pathLength="1" d="M8 12h8" />
      </g>
    </AnimatedIcon>
  );
}
