import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Briefcase, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BriefcaseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="briefcase">
      <g data-part="dust">
        <path d="M2.5 21.5H.5M21.5 21.5h2" />
      </g>
      <g data-part="lift">
        <g data-part="handle">
          <path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" />
        </g>
        <g data-part="body">
          <rect data-fill="solid" x="3" y="7.5" width="18" height="13" rx="2.5" />
          <path data-fill="cutout" d="M3 13.5h5.5M15.5 13.5H21" />
          <g data-part="clasp">
            <path data-fill="cutout" d="M12 12.5v2" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Briefcase 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BriefcaseIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="briefcase-2">
      <g data-part="snap">
        <path d="M21.73 11.97L23.26 10.69" />
        <path d="M22.1 13L24.1 13" />
        <path d="M21.73 14.03L23.26 15.31" />
      </g>
      <g data-part="sheet">
        <rect x="13" y="6.5" width="4.5" height="5.5" rx="1" />
      </g>
      <g data-part="case">
        <path data-fill="solid" d="M4 14h16v4a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18z" />
        <g data-part="lid">
          <path d="M7.37 6.44L6.86 5.03A1.5 1.5 0 0 1 7.76 3.1L9.64 2.42A1.5 1.5 0 0 1 11.56 3.32L12.07 4.73" />
          <path
            data-fill="solid"
            d="M3.74 12.55L3.06 10.67A2.5 2.5 0 0 1 4.55 7.46L14.89 3.7A2.5 2.5 0 0 1 18.09 5.19L18.78 7.07z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Briefcase 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BriefcaseIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="briefcase-3">
      <g data-part="sheet-l">
        <rect x="6.5" y="0.5" width="4" height="5" rx="0.8" />
      </g>
      <g data-part="sheet-r">
        <rect x="13.5" y="0.5" width="4" height="5" rx="0.8" />
      </g>
      <g data-part="bag">
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
        <path data-fill="solid" d="M3.5 9v9A2.5 2.5 0 0 0 6 20.5h12a2.5 2.5 0 0 0 2.5-2.5V9" />
        <g data-part="stud">
          <circle data-fill="hole" cx="12" cy="18" r="0.75" />
        </g>
        <g data-part="flap">
          <path data-fill="knockout" d="M5.5 7h13a2 2 0 0 1 2 2v2c-2 3-5 4.5-8.5 4.5S5.5 14 3.5 11V9a2 2 0 0 1 2-2z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
