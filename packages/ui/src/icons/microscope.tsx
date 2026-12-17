import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Microscope, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MicroscopeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope">
      <g data-part="find">
        <circle cx="19.5" cy="4.5" r="3" />
        <path d="M18.6 4h.01" />
        <path d="M20.6 5.4h.01" />
      </g>
      <g data-part="beam">
        <path d="M7 15.5H5M7.5 13.5 6 12.5M13 15.5h2" />
      </g>
      <g data-part="scope">
        <path d="M4.5 21.5h15" />
        <path d="M14.5 21.5a6.5 6.5 0 0 0 0-13H13" />
        <path d="M6.5 18.5h7" />
        <g data-part="tube">
          <path d="M10 13v1.5" />
          <path data-fill="solid" d="M7 6.5h6V11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" />
          <rect data-fill="solid" x="8.5" y="2.5" width="3" height="4" rx="1" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Microscope 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MicroscopeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope-2">
      <g data-part="focus">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="view">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="cell">
          <circle data-fill="hole" cx="9.5" cy="9.5" r="2.25" />
        </g>
        <g data-part="twin">
          <circle data-fill="hole" cx="9.5" cy="9.5" r="2.25" />
        </g>
        <g data-part="rod">
          <path data-fill="cutout" d="M15.5 8.5l2 3" />
        </g>
        <g data-part="specks">
          <path data-fill="cutout" d="M10 16.5h.01" />
          <path data-fill="cutout" d="M13.5 17.5h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Microscope 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MicroscopeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope-3">
      <g data-part="glint">
        <path d="M20.5 1.8v2.4M19.3 3h2.4" />
      </g>
      <g data-part="splash">
        <path d="M6.11 15.7L4.56 14.8" />
        <path d="M7.5 14.9L7.5 13.1" />
        <path d="M8.89 15.7L10.44 14.8" />
      </g>
      <g data-part="drop">
        <circle data-fill="solid" cx="7.6" cy="12.6" r="0.8" />
      </g>
      <g data-part="stand">
        <path d="M6 21h13" />
        <path d="M17 21v-8.5a3 3 0 0 0-2.6-3" />
        <path d="M5.5 17.5H17" />
      </g>
      <g data-part="tube">
        <path d="M10 12.96L9.25 14.26" />
        <path
          data-fill="solid"
          d="M13.13 5.54L14.87 6.54A1.5 1.5 0 0 1 15.42 8.58L12.92 12.92A1.5 1.5 0 0 1 10.87 13.46L9.13 12.46A1.5 1.5 0 0 1 8.58 10.42L11.08 6.08A1.5 1.5 0 0 1 13.13 5.54z"
        />
        <path
          data-fill="solid"
          d="M15.32 2.75L16.18 3.25A1 1 0 0 1 16.55 4.62L15.8 5.92A1 1 0 0 1 14.43 6.29L13.57 5.79A1 1 0 0 1 13.2 4.42L13.95 3.12A1 1 0 0 1 15.32 2.75z"
        />
      </g>
    </AnimatedIcon>
  );
}
