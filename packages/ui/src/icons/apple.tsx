import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Apple, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function AppleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple">
      <g data-part="dust">
        <path d="M5.5 21.6c-1.3-.3-2.2.2-2.6 1" />
        <path d="M18.5 21.6c1.3-.3 2.2.2 2.6 1" />
      </g>
      <g data-part="hang">
        <g data-part="apple">
          <path
            data-fill="solid"
            d="M12 8.5C10.8 7.6 9.4 7 8 7 5.2 7 3.5 9.2 3.5 12c0 4 2.7 9.5 5.5 9.5 1.2 0 1.8-.7 3-.7s1.8.7 3 .7c2.8 0 5.5-5.5 5.5-9.5 0-2.8-1.7-5-4.5-5-1.4 0-2.8.6-4 1.5z"
          />
          <path d="M12 8.5c0-1.6-.3-3-1-4.2" />
          <g data-part="leaf">
            <path data-fill="solid" d="M12.6 5.6c.3-2.2 2-3.5 4.6-3.5-.1 2.4-1.9 3.7-4.6 3.5z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Apple 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function AppleIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple-2">
      <g data-part="crumbs-1">
        <path d="M21 9.8h.01" />
        <path d="M22.3 12.2h.01" />
        <path d="M21.2 14.6h.01" />
      </g>
      <g data-part="crumbs-2">
        <path d="M21.49 10.33L23.02 9.04" />
        <path d="M22.1 12L24.1 12" />
        <path d="M21.49 13.67L23.02 14.96" />
      </g>
      <g data-part="apple">
        <path
          data-fill="solid"
          d="M12 8.5C10.8 7.6 9.4 7 8 7 5.2 7 3.5 9.2 3.5 12c0 4 2.7 9.5 5.5 9.5 1.2 0 1.8-.7 3-.7s1.8.7 3 .7c1.9 0 3.8-2.6 4.8-6a4 4 0 0 1-.6-7c-.8-.9-1.9-1.5-3.2-1.5-1.4 0-2.8.6-4 1.5z"
        />
        <g data-part="leaf">
          <path data-fill="solid" d="M12 6.2c0-2.2 1.5-3.9 3.8-4.2 0 2.2-1.5 3.9-3.8 4.2z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Apple 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function AppleIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple-3">
      <g data-part="whoosh">
        <path d="M5 13c-1-3 0-6.5 2.5-8.5" />
        <path d="M19 13c1-3 0-6.5-2.5-8.5" />
      </g>
      <g data-part="thud">
        <path d="M6 22H3.5M18 22h2.5" />
      </g>
      <g data-part="toss">
        <path
          data-fill="solid"
          d="M6.5 8c-.3-1.3.9-2.1 2.5-2.1 1.1 0 2.2.4 3 1.1.8-.7 1.9-1.1 3-1.1 1.6 0 2.8.8 2.5 2.1-1.8 1.2-2.9 3.2-2.9 5.5s1.1 4.2 2.7 5.5c.3 1.3-.9 2.2-2.3 2.2-1.1 0-2.1-.5-3-.9-.9.4-1.9.9-3 .9-1.4 0-2.6-.9-2.3-2.2 1.6-1.3 2.7-3.2 2.7-5.5S8.3 9.2 6.5 8z"
        />
        <g data-part="stem">
          <path d="M12 7c0-1.4.4-2.6 1.3-3.6" />
        </g>
        <g data-part="pip">
          <path data-fill="cutout" d="M12 12.3v2.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
