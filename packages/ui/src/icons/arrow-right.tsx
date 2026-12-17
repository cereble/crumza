import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow right, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right">
      <g data-part="trail">
        <path d="M2.5 8.5h4M1.5 15.5h3.5" />
      </g>
      <g data-part="arrow">
        <path d="M5 12h14" />
        <path data-fill="solid" d="M12 5l7 7-7 7" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow right 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowRightIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="arrow">
        <path data-fill="cutout" d="M8 12L16 12" />
        <path data-fill="cutout" d="M12.5 8.5L16 12L12.5 15.5" />
      </g>
      <g data-part="sparks">
        <path d="M23.2 12L25 12" />
        <path d="M21.9 7.1L23.5 6.2" />
        <path d="M21.9 16.9L23.5 17.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Arrow right 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ArrowRightIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right-3">
      <g data-part="shock">
        <circle cx="4.5" cy="12" r="1.5" />
      </g>
      <g data-part="sparks">
        <path d="M4.5 7.6L4.5 5.6" />
        <path d="M4.5 16.4L4.5 18.4" />
        <path d="M1.4 8.9L0 7.5" />
        <path d="M1.4 15.1L0 16.5" />
      </g>
      <g data-part="dot">
        <circle data-fill="solid" cx="4.5" cy="12" r="1.5" />
      </g>
      <g data-part="arrow">
        <path d="M9 12L19.5 12" />
        <path data-fill="solid" d="M14 6.5L19.5 12L14 17.5" />
      </g>
    </AnimatedIcon>
  );
}
