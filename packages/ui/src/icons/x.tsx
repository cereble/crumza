import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** X, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function XIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="x">
      <g data-part="cross">
        <g data-part="stroke-a">
          <path d="M18 6 6 18" />
        </g>
        <g data-part="stroke-b">
          <path d="M6 6l12 12" />
        </g>
      </g>
      <g data-part="ring">
        <path d="M12 2.5V4M12 20v1.5M2.5 12H4M20 12h1.5" />
      </g>
    </AnimatedIcon>
  );
}

/** X 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function XIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="x-2">
      <g data-part="shock">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="a1">
        <path data-fill="cutout" d="M12 12 8.8 8.8" />
      </g>
      <g data-part="a2">
        <path data-fill="cutout" d="M12 12l3.2-3.2" />
      </g>
      <g data-part="a3">
        <path data-fill="cutout" d="M12 12l3.2 3.2" />
      </g>
      <g data-part="a4">
        <path data-fill="cutout" d="M12 12l-3.2 3.2" />
      </g>
    </AnimatedIcon>
  );
}

/** X 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function XIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="x-3">
      <g data-part="chips">
        <path d="M-3.09 13.27L-4.02 15.26" />
        <path d="M-3.8 12.52L-5.85 13.33" />
        <path d="M-3.8 11.48L-5.85 10.67" />
        <path d="M-3.09 10.73L-4.02 8.74" />
      </g>
      <g data-part="key">
        <path
          data-fill="solid"
          d="M9.2 5h9.3A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5H9.2a2 2 0 0 1-1.5-.7L2.6 12.7a1 1 0 0 1 0-1.4l5.1-5.6A2 2 0 0 1 9.2 5z"
        />
        <g data-part="cross">
          <path data-fill="cutout" d="M11.5 9.5l5 5M16.5 9.5l-5 5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
