import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Handshake, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HandshakeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="handshake">
      <g data-part="spark-l">
        <path d="M5.5 1.4v2.2M4.4 2.5h2.2" />
      </g>
      <g data-part="spark-r">
        <path d="M18.5 1.4v2.2M17.4 2.5h2.2" />
      </g>
      <g data-part="cuff-l">
        <path data-fill="solid" d="M1.5 5.5h3l-1 9h-3z" />
      </g>
      <g data-part="cuff-r">
        <path data-fill="solid" d="M22.5 5.5h-3l1 9h3z" />
      </g>
      <g data-part="grip">
        <path d="M4.5 6.5h5.5l-3 3a1.6 1.6 0 0 0 2.3 2.3l2.2-1.8a2.8 2.8 0 0 1 3.6 0l4.6 4.4" />
        <path d="M19.5 6.5h-3.2a4.5 4.5 0 0 0-3.4 1.2" />
        <path d="M3.8 14.5l5 5a1.4 1.4 0 0 0 2-2" />
        <g data-part="fingers">
          <path d="M9 15.8l3 3a1.4 1.4 0 0 0 2-2l-1.2-1.2M12.2 13.5l3.2 3.2a1.4 1.4 0 0 0 2-2l-1.2-1.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Handshake 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HandshakeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="handshake-2">
      <g data-part="heart">
        <path data-fill="solid" d="M12 7.25C7.73 4.4 8.96 0.98 12 2.88C15.04 0.98 16.27 4.4 12 7.25z" />
      </g>
      <g data-part="burst">
        <path d="M6.8 11.5L4.9 10.4" />
        <path d="M12 8.5L12 6.3" />
        <path d="M17.2 11.5L19.1 10.4" />
      </g>
      <g data-part="left">
        <rect data-fill="solid" x="1" y="11" width="2.5" height="7" rx="1" />
        <rect data-fill="solid" x="3.5" y="10" width="7.6" height="9" rx="2.8" />
        <path data-fill="cutout" d="M8.6 12.6h2.5M8.6 14.5h2.5M8.6 16.4h2.5M5.4 12.4q1.6-.9 3.2.2" />
      </g>
      <g data-part="right">
        <rect data-fill="solid" x="20.5" y="11" width="2.5" height="7" rx="1" />
        <rect data-fill="solid" x="12.9" y="10" width="7.6" height="9" rx="2.8" />
        <path data-fill="cutout" d="M15.4 12.6h-2.5M15.4 14.5h-2.5M15.4 16.4h-2.5M18.6 12.4q-1.6-.9-3.2.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Handshake 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HandshakeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="handshake-3">
      <g data-part="spark">
        <path d="M10.31 8.88L8.43 8.2" />
        <path d="M10.97 8.03L9.82 6.39" />
        <path d="M12 7.7L12 5.7" />
        <path d="M13.03 8.03L14.18 6.39" />
        <path d="M13.69 8.88L15.57 8.2" />
      </g>
      <g data-part="p-l">
        <circle data-fill="solid" cx="5.5" cy="6.5" r="2.5" />
        <path data-fill="solid" d="M2.5 20.5V15a3 3 0 0 1 6 0v5.5z" />
      </g>
      <g data-part="p-r">
        <circle data-fill="solid" cx="18.5" cy="6.5" r="2.5" />
        <path data-fill="solid" d="M15.5 20.5V15a3 3 0 0 1 6 0v5.5z" />
      </g>
      <g data-part="arms">
        <path d="M8.5 14l3.5 2 3.5-2" />
      </g>
      <g data-part="knot">
        <circle data-fill="solid" cx="12" cy="16" r="1.2" />
      </g>
    </AnimatedIcon>
  );
}
