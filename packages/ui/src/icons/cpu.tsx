import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** CPU, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CpuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu">
      <g data-part="flash">
        <path d="M19.5 4.5L20.91 3.09" />
        <path d="M19.5 19.5L20.91 20.91" />
        <path d="M4.5 19.5L3.09 20.91" />
        <path d="M4.5 4.5L3.09 3.09" />
      </g>
      <g data-part="chip">
        <g data-part="pt">
          <path d="M9 5V2M15 5V2" />
        </g>
        <g data-part="pr">
          <path d="M19 9h3M19 15h3" />
        </g>
        <g data-part="pb">
          <path d="M9 19v3M15 19v3" />
        </g>
        <g data-part="pl">
          <path d="M5 9H2M5 15H2" />
        </g>
        <rect data-fill="solid" x="5" y="5" width="14" height="14" rx="2.5" />
        <g data-part="core">
          <rect data-fill="hole" x="9" y="9" width="6" height="6" rx="1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** CPU 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CpuIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu-2">
      <g data-part="steam-1">
        <path d="M9.5 4c-1-1 1-2 0-3" />
      </g>
      <g data-part="steam-2">
        <path d="M14.5 4c1-1-1-2 0-3" />
      </g>
      <g data-part="dust">
        <path d="M2 19.5H0M22 19.5h2" />
      </g>
      <g data-part="chip">
        <g data-part="legs-t">
          <path d="M7 8V5M12 8V5M17 8V5" />
        </g>
        <g data-part="legs-b">
          <path d="M7 16v3M12 16v3M17 16v3" />
        </g>
        <rect data-fill="solid" x="3" y="8" width="18" height="8" rx="2" />
        <path data-fill="cutout" d="M3 10.5a1.5 1.5 0 0 1 0 3" />
        <path data-fill="cutout" d="M8 12h4.5" />
        <g data-part="led">
          <path data-fill="cutout" d="M16.5 12h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** CPU 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CpuIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cpu-3">
      <g data-part="echo">
        <rect x="7.5" y="7.5" width="9" height="9" rx="2" />
      </g>
      <path d="M12 7.5V5M12 16.5V19M16.5 10h3V6.5M16.5 14h3v3.5M7.5 10h-3V6.5M7.5 14h-3v3.5" />
      <g data-part="n-t">
        <circle data-fill="solid" cx="12" cy="3.5" r="1.5" />
      </g>
      <g data-part="s-t">
        <circle data-fill="solid" cx="12" cy="5" r="1" />
      </g>
      <g data-part="n-ru">
        <circle data-fill="solid" cx="19.5" cy="5" r="1.5" />
      </g>
      <g data-part="s-ru">
        <circle data-fill="solid" cx="19.5" cy="6.5" r="1" />
      </g>
      <g data-part="n-rd">
        <circle data-fill="solid" cx="19.5" cy="19" r="1.5" />
      </g>
      <g data-part="s-rd">
        <circle data-fill="solid" cx="19.5" cy="17.5" r="1" />
      </g>
      <g data-part="n-b">
        <circle data-fill="solid" cx="12" cy="20.5" r="1.5" />
      </g>
      <g data-part="s-b">
        <circle data-fill="solid" cx="12" cy="19" r="1" />
      </g>
      <g data-part="n-ld">
        <circle data-fill="solid" cx="4.5" cy="19" r="1.5" />
      </g>
      <g data-part="s-ld">
        <circle data-fill="solid" cx="4.5" cy="17.5" r="1" />
      </g>
      <g data-part="n-lu">
        <circle data-fill="solid" cx="4.5" cy="5" r="1.5" />
      </g>
      <g data-part="s-lu">
        <circle data-fill="solid" cx="4.5" cy="6.5" r="1" />
      </g>
      <g data-part="chip">
        <rect data-fill="solid" x="7.5" y="7.5" width="9" height="9" rx="2" />
        <g data-part="core">
          <rect data-fill="hole" x="10.5" y="10.5" width="3" height="3" rx="0.75" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
