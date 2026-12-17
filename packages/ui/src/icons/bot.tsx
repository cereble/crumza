import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bot, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot">
      <g data-part="ping">
        <path d="M9.2 2.6a4 4 0 0 1 5.6 0" />
      </g>
      <g data-part="head">
        <g data-part="antenna">
          <path d="M12 8V5" />
          <circle data-fill="solid" cx="12" cy="4" r="1" />
        </g>
        <rect data-fill="solid" x="4" y="8" width="16" height="12" rx="3" />
        <path d="M2 13v3M22 13v3" />
        <g data-part="eyes">
          <path data-fill="cutout" d="M9 13v2M15 13v2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bot 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BotIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot-2">
      <g data-part="hi">
        <path d="M21 7.5 22.5 6M22 10.5h2M18.5 6.5v-2" />
      </g>
      <g data-part="bot">
        <path d="M10 17.5V21M14 17.5V21" />
        <g data-part="arm-l">
          <path d="M8 13 5 16" />
        </g>
        <g data-part="arm-r">
          <path d="M16 13 19.5 9.5" />
        </g>
        <rect data-fill="solid" x="8" y="11.5" width="8" height="6" rx="2" />
        <path data-fill="cutout" d="M12 14.5h.01" />
        <g data-part="head">
          <path d="M12 8.5v3" />
          <rect data-fill="solid" x="7.5" y="2.5" width="9" height="6" rx="2.5" />
          <g data-part="eyes">
            <path data-fill="cutout" d="M10.5 5v1M13.5 5v1" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bot 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BotIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bot-3">
      <g data-part="scan-r">
        <path d="M21 12.5h2.5M21 15.5h2" />
      </g>
      <g data-part="scan-l">
        <path d="M3 12.5H.5M3 15.5H1" />
      </g>
      <g data-part="droid">
        <g data-part="feel-l">
          <path d="M9.5 7.5 8 4" />
        </g>
        <g data-part="feel-r">
          <path d="M14.5 7.5 16 4" />
        </g>
        <path data-fill="solid" d="M5 20v-6a7 7 0 0 1 14 0v6z" />
        <rect data-fill="hole" x="7.5" y="11.5" width="9" height="4.5" rx="2.25" />
        <g data-part="eye">
          <path d="M11.75 13.75h.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
