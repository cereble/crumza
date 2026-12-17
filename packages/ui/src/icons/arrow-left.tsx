import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow left, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left">
      <g data-part="trail">
        <path d="M17.5 8.5h4M19 15.5h3.5" />
      </g>
      <g data-part="arrow">
        <path d="M19 12H5" />
        <path data-fill="solid" d="M12 19l-7-7 7-7" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow left 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowLeftIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="arrow">
        <path data-fill="cutout" d="M16 12L8 12" />
        <path data-fill="cutout" d="M11.5 8.5L8 12L11.5 15.5" />
      </g>
      <g data-part="sparks">
        <path d="M0.8 12L-1 12" />
        <path d="M2.1 7.1L0.5 6.2" />
        <path d="M2.1 16.9L0.5 17.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow left 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowLeftIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-3">
      <g data-part="shock">
        <circle cx="19.5" cy="12" r="1.5" />
      </g>
      <g data-part="sparks">
        <path d="M19.5 7.6L19.5 5.6" />
        <path d="M19.5 16.4L19.5 18.4" />
        <path d="M22.6 8.9L24 7.5" />
        <path d="M22.6 15.1L24 16.5" />
      </g>
      <g data-part="dot">
        <circle data-fill="solid" cx="19.5" cy="12" r="1.5" />
      </g>
      <g data-part="arrow">
        <path d="M15 12L4.5 12" />
        <path data-fill="solid" d="M10 6.5L4.5 12L10 17.5" />
      </g>
    </AnimatedIcon>
  );
}
