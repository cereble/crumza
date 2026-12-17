import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow up, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up">
      <g data-part="smoke">
        <circle data-fill="solid" cx="9.5" cy="21.5" r="1" />
        <circle data-fill="solid" cx="14.5" cy="21.8" r="0.8" />
        <circle data-fill="solid" cx="12" cy="22.6" r="1.1" />
      </g>
      <g data-part="arrow">
        <path d="M12 20V5" />
        <path data-fill="solid" d="M6 11l6-6 6 6" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow up 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="arrow">
        <path data-fill="cutout" d="M12 16L12 8" />
        <path data-fill="cutout" d="M8.5 11.5L12 8L15.5 11.5" />
      </g>
      <g data-part="sparks">
        <path d="M12 0.8L12 -1" />
        <path d="M7.1 2.1L6.2 0.5" />
        <path d="M16.9 2.1L17.8 0.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow up 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-3">
      <g data-part="shock">
        <circle cx="12" cy="19.5" r="1.5" />
      </g>
      <g data-part="sparks">
        <path d="M7.6 19.5L5.6 19.5" />
        <path d="M16.4 19.5L18.4 19.5" />
        <path d="M8.9 22.6L7.5 24" />
        <path d="M15.1 22.6L16.5 24" />
      </g>
      <g data-part="dot">
        <circle data-fill="solid" cx="12" cy="19.5" r="1.5" />
      </g>
      <g data-part="arrow">
        <path d="M12 15L12 4.5" />
        <path data-fill="solid" d="M6.5 10L12 4.5L17.5 10" />
      </g>
    </AnimatedIcon>
  );
}
