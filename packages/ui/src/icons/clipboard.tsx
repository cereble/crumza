import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clipboard, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ClipboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard">
      <g data-part="thud">
        <path d="M2.5 11H.5M2.5 16H.5M21.5 11h2M21.5 16h2" />
      </g>
      <g data-part="sparks">
        <path d="M21.5 2.3v2.4M20.3 3.5h2.4" />
        <path d="M2.3 4.5v2M1.3 5.5h2" />
        <path d="M22 20.1v1.8M21.1 21h1.8" />
      </g>
      <g data-part="board">
        <rect data-fill="solid" x="4.5" y="5" width="15" height="16.5" rx="2.5" />
        <g data-part="tick">
          <path data-fill="cutout" d="M8.5 14l2.5 2.5 4.5-5" />
        </g>
      </g>
      <g data-part="clip">
        <path d="M10.5 3.5a1.5 1.5 0 0 1 3 0" />
        <rect data-fill="knockout" x="8.5" y="3.5" width="7" height="3.5" rx="1.25" />
      </g>
    </AnimatedIcon>
  );
}

/** Clipboard 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ClipboardIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard-2">
      <g data-part="hang">
        <path
          data-fill="solid"
          d="M8.2 5.23L18.05 6.97A2.5 2.5 0 0 1 20.08 9.86L18.17 20.7A2.5 2.5 0 0 1 15.27 22.72L5.43 20.99A2.5 2.5 0 0 1 3.4 18.09L5.31 7.26A2.5 2.5 0 0 1 8.2 5.23z"
        />
        <g data-part="b1">
          <circle data-fill="hole" cx="8.64" cy="11.4" r="0.4" />
        </g>
        <g data-part="b2">
          <circle data-fill="hole" cx="8.03" cy="14.85" r="0.4" />
        </g>
        <g data-part="b3">
          <circle data-fill="hole" cx="7.42" cy="18.29" r="0.4" />
        </g>
        <path data-fill="cutout" data-part="row-1" pathLength="1" d="M12.09 12.01L16.03 12.7" />
        <path data-fill="cutout" data-part="row-2" pathLength="1" d="M11.48 15.45L15.42 16.15" />
        <path data-fill="cutout" data-part="row-3" pathLength="1" d="M10.87 18.9L13.33 19.34" />
        <path
          data-fill="knockout"
          d="M11.51 3.78L15.45 4.48A1.5 1.5 0 0 1 16.66 6.21L16.49 7.2A1.5 1.5 0 0 1 14.75 8.42L10.81 7.72A1.5 1.5 0 0 1 9.6 5.98L9.77 5A1.5 1.5 0 0 1 11.51 3.78z"
        />
      </g>
      <g data-part="pin">
        <path d="M11.64 1.79L10.37 0.52" />
        <path d="M13.48 1.03L13.48 -0.77" />
        <path d="M15.32 1.79L16.59 0.52" />
      </g>
    </AnimatedIcon>
  );
}

/** Clipboard 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ClipboardIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clipboard-3">
      <g data-part="spark">
        <path d="M20 3.7v2.6M18.7 5h2.6" />
      </g>
      <g data-part="board">
        <path data-fill="solid" d="M16 10V7a2.5 2.5 0 0 0-2.5-2.5h-8A2.5 2.5 0 0 0 3 7v11.5A2.5 2.5 0 0 0 5.5 21h3" />
        <path data-fill="cutout" d="M6.5 11h6" />
        <path data-fill="cutout" data-part="sign" pathLength="1" d="M5.5 15.5c.7-1.5 1.5-1.5 2 0s1.3 1.5 2 0" />
      </g>
      <g data-part="clip">
        <rect data-fill="knockout" x="6" y="2.5" width="7" height="4" rx="1.5" />
      </g>
      <g data-part="pen">
        <path data-fill="solid" d="M10.5 20.5l1-3.5 6.5-6.5a1.77 1.77 0 0 1 2.5 2.5L14 19.5z" />
      </g>
    </AnimatedIcon>
  );
}
