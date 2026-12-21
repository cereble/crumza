import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Check circle. */
export function CheckCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check-circle">
      <g data-part="dial">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <path data-fill="cutout" data-part="hours" opacity="0" d="M18.12 12h.38M12 18.12v.38M5.88 12H5.5" />
        <path data-fill="cutout" data-part="noon" opacity="0" d="M12 5.88V5.5" />
        <g data-part="joint">
          <path data-fill="cutout" data-part="hour" d="M10.55 15.18Q10.13 15.18 9.58 14.63L7.2 12.25" />
          <g data-part="minute">
            <path data-fill="cutout" d="M10.55 15.18Q10.97 15.18 11.52 14.63L14.55 11.6" />
            <path data-fill="cutout" data-part="tip" d="M14.28 11.87L16.8 9.35" />
          </g>
          <circle data-fill="cutout" data-part="pin" opacity="0" cx="10.55" cy="15.18" r=".55" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
