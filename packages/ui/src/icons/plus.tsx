import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plus, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus">
      <g data-part="cross">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </g>
      <g data-part="burst">
        <path d="M5.5 5.5h.01M18.5 5.5h.01M5.5 18.5h.01M18.5 18.5h.01" />
      </g>
    </AnimatedIcon>
  );
}

/** Plus 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlusIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="h">
        <path data-fill="cutout" d="M8 12h8" />
      </g>
      <g data-part="v">
        <path data-fill="cutout" d="M12 8v8" />
      </g>
      <g data-part="zap-r">
        <path d="M22.39 11.2L24.03 9.72" />
        <path d="M22.7 12L24.9 12" />
        <path d="M22.39 12.8L24.03 14.28" />
      </g>
      <g data-part="zap-b">
        <path d="M12.8 22.39L14.28 24.03" />
        <path d="M12 22.7L12 24.9" />
        <path d="M11.2 22.39L9.72 24.03" />
      </g>
    </AnimatedIcon>
  );
}

/** Plus 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus-3">
      <g data-part="skid">
        <path d="M0.5 19.5h3M-1 15.5h3M0.5 11.5h2.5" />
      </g>
      <g data-part="roll">
        <g data-part="box">
          <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5" />
          <g data-part="cross">
            <path data-fill="cutout" d="M12 8v8M8 12h8" />
          </g>
        </g>
      </g>
      <g data-part="stars">
        <path d="M21.5 1.2v2.6M20.2 2.5h2.6" />
        <path d="M2.5 2.5v2M1.5 3.5h2" />
      </g>
    </AnimatedIcon>
  );
}
