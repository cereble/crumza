import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** School 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SchoolIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="school-2">
      <g data-part="chime">
        <path d="M5.5 3q-1.7 2.8 0 5.6M18.5 3q1.7 2.8 0 5.6" />
      </g>
      <g data-part="kid-l">
        <path d="M2 20h.01" />
      </g>
      <g data-part="kid-r">
        <path d="M22 20h.01" />
      </g>
      <g data-part="house">
        <path d="M5.5 14.5l-2 1.7M18.5 14.5l2 1.7" />
        <path data-fill="solid" d="M5.5 21v-6.5l3-2.5V5.5a3.5 3.5 0 0 1 7 0V12l3 2.5V21z" />
        <g data-part="bell">
          <path data-fill="cutout" d="M12 4.5V7" />
        </g>
        <g data-part="door">
          <path data-fill="hole" d="M10.5 21v-3a1.5 1.5 0 0 1 3 0v3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** School 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SchoolIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="school-3">
      <g data-part="glint">
        <path d="M2.09 1.9L0.54 1" />
        <path d="M4 0.8L4 -1" />
        <path d="M5.91 1.9L7.46 1" />
      </g>
      <path d="M4 21V3" />
      <g data-part="flag">
        <path data-fill="solid" d="M4 3.5h5.5L8 6l1.5 2.5H4z" />
      </g>
      <g data-part="hall">
        <path data-fill="solid" d="M10 21v-9.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1V21z" />
        <path data-fill="hole" d="M14.5 21v-2.5h3V21" />
        <g data-part="w1">
          <path data-fill="cutout" d="M13 14h.01" />
        </g>
        <g data-part="w2">
          <path data-fill="cutout" d="M16 14h.01" />
        </g>
        <g data-part="w3">
          <path data-fill="cutout" d="M19 14h.01" />
        </g>
      </g>
      <path d="M2 21h20" />
    </AnimatedIcon>
  );
}
