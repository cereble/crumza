import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Target, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TargetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="outer">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="mid">
        <circle data-fill="cutout" cx="12" cy="12" r="5.5" />
      </g>
      <g data-part="bull">
        <circle data-fill="hole" cx="12" cy="12" r="1.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Target 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TargetIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target-2">
      <g data-part="echo">
        <circle cx="10" cy="13.5" r="8" />
      </g>
      <g data-part="board">
        <circle cx="10" cy="13.5" r="8" />
        <g data-part="ring">
          <circle cx="10" cy="13.5" r="4.5" />
        </g>
        <circle data-fill="solid" cx="10" cy="13.5" r="1.2" />
      </g>
      <g data-part="dart">
        <path d="M10 13.5 16.5 7" />
        <path data-fill="solid" d="M16.5 7V4L19 1.5v3h3L19.5 7z" />
      </g>
    </AnimatedIcon>
  );
}

/** Target 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TargetIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="target-3">
      <g data-part="lock">
        <path d="M18.79 5.21L20.49 3.51" />
        <path d="M18.79 18.79L20.49 20.49" />
        <path d="M5.21 18.79L3.51 20.49" />
        <path d="M5.21 5.21L3.51 3.51" />
      </g>
      <g data-part="scope">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      </g>
      <g data-part="dot">
        <circle data-fill="solid" cx="12" cy="12" r="1.5" />
      </g>
    </AnimatedIcon>
  );
}
