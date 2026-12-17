import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Camera, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CameraIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera">
      <g data-part="flash">
        <path d="M2.99 8.00L1.09 6.90" />
        <path d="M8.44 3.43L7.69 1.36" />
        <path d="M15.56 3.43L16.31 1.36" />
        <path d="M21.01 8.00L22.91 6.90" />
      </g>
      <g data-part="body">
        <path
          data-fill="solid"
          d="M3 9.5A2.5 2.5 0 0 1 5.5 7h1.6a1.5 1.5 0 0 0 1.25-.67l.65-.98a1.5 1.5 0 0 1 1.25-.67h3.5a1.5 1.5 0 0 1 1.25.67l.65.98A1.5 1.5 0 0 0 16.9 7h1.6A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"
        />
        <g data-part="lens">
          <circle data-fill="cutout" cx="12" cy="13.2" r="3.6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Camera 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CameraIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera-2">
      <g data-part="flash">
        <path d="M2.47 4L0.31 2.75" />
        <path d="M5.53 0.6L4.06 -1.42" />
        <path d="M9.71 -1.26L9.19 -3.7" />
        <path d="M14.29 -1.26L14.81 -3.7" />
        <path d="M18.47 0.6L19.94 -1.42" />
        <path d="M21.53 4L23.69 2.75" />
      </g>
      <g data-part="photo">
        <path d="M6.5 15v4.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5V15" />
      </g>
      <g data-part="body">
        <rect data-fill="solid" x="3.5" y="3.5" width="17" height="12.5" rx="3" />
        <path data-fill="cutout" d="M16.6 6.4h1" />
        <g data-part="lens">
          <circle data-fill="hole" cx="12" cy="9.75" r="3.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Camera 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CameraIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera-3">
      <g data-part="flash">
        <path d="M16.21 1.84L17.17 -0.47" />
        <path d="M22.16 7.79L24.47 6.83" />
        <path d="M22.16 16.21L24.47 17.17" />
        <path d="M16.21 22.16L17.17 24.47" />
        <path d="M7.79 22.16L6.83 24.47" />
        <path d="M1.84 16.21L-0.47 17.17" />
        <path d="M1.84 7.79L-0.47 6.83" />
        <path d="M7.79 1.84L6.83 -0.47" />
      </g>
      <g data-part="ghost">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="iris">
        <path data-fill="cutout" d="M14.08 8.40L19.25 17.35" />
        <path data-fill="cutout" d="M16.16 12.00L10.99 20.95" />
        <path data-fill="cutout" d="M14.08 15.60L3.74 15.60" />
        <path data-fill="cutout" d="M9.92 15.60L4.75 6.65" />
        <path data-fill="cutout" d="M7.84 12.00L13.01 3.05" />
        <path data-fill="cutout" d="M9.92 8.40L20.26 8.40" />
      </g>
    </AnimatedIcon>
  );
}
