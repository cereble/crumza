import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paperclip, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaperclipIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paperclip">
      <g data-part="swing">
        <g data-part="wire">
          <path d="M15 9v7.5a4 4 0 0 1-8 0V6a3 3 0 0 1 6 0v9.5a2 2 0 0 1-4 0V8" />
        </g>
      </g>
      <g data-part="spark">
        <path d="M19 4v2.6M17.7 5.3h2.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Paperclip 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaperclipIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paperclip-2">
      <g data-part="spark">
        <path d="M4.5 3.2v2.6M3.2 4.5h2.6" />
      </g>
      <g data-part="spark-2">
        <path d="M20 18.9v2.2M18.9 20h2.2" />
      </g>
      <g data-part="twirl">
        <path
          data-part="wire"
          pathLength="1"
          d="M15.6 6.6l-7.57 7.73a1.8 1.8 0 0 0 2.55 2.55l7.57-7.73a3.6 3.6 0 1 0-5.09-5.09l-7.54 7.7a5.4 5.4 0 1 0 7.64 7.64l7.54-7.7"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Paperclip 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PaperclipIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paperclip-3">
      <g data-part="page">
        <rect data-fill="solid" x="5" y="6" width="14" height="15.5" rx="2.5" />
        <path data-fill="cutout" d="M14.5 10.5h1.5M8.5 14.5h7.5M8.5 17.5h4.5" />
      </g>
      <g data-part="zing">
        <path d="M4.8 4.29L2.45 3.43" />
        <path d="M7.52 1.41L6.53 -0.89" />
        <path d="M11.48 1.41L12.47 -0.89" />
        <path d="M14.2 4.29L16.55 3.43" />
      </g>
      <g data-part="fly">
        <g data-part="clip">
          <path d="M7.5 6V4.5a2 2 0 0 1 4 0V6M9.5 6v-.5" />
          <path data-fill="cutout" d="M7.5 6v3.5M11.5 6v5a1 1 0 0 1-2 0V6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
