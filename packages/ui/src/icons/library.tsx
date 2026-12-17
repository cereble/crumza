import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Library, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LibraryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="library">
      <g data-part="puff">
        <path d="M7.28 8.12L5.41 7.44" />
        <path d="M8.12 7.28L7.44 5.41" />
        <path d="M9.3 7.39L10.3 5.66" />
      </g>
      <g data-part="dust">
        <path d="M2 21.5H0M22.5 21.5h2" />
      </g>
      <g data-part="a">
        <rect data-fill="knockout" x="3.5" y="4" width="4.5" height="16.5" rx="1.2" />
        <path data-fill="cutout" d="M3.5 8H8" />
      </g>
      <g data-part="c">
        <path
          data-fill="knockout"
          d="M13.96 6.23L15.69 5.73Q16.84 5.4 17.17 6.56L20.51 18.19Q20.84 19.34 19.68 19.67L17.95 20.17Q16.8 20.5 16.47 19.35L13.13 7.72Q12.8 6.56 13.96 6.23z"
        />
        <path data-fill="cutout" d="M13.91 10.41L17.94 9.25" />
      </g>
      <g data-part="b">
        <rect data-fill="knockout" x="8" y="7" width="4.5" height="13.5" rx="1.2" />
        <path data-fill="cutout" d="M8 16.5h4.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Library 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LibraryIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="library-2">
      <g data-part="dust-l">
        <path d="M1.5 22h-2M2 19.5H.5" />
      </g>
      <g data-part="dust-r">
        <path d="M22.5 22h2M22 19.5h1.5" />
      </g>
      <g data-part="tip-r">
        <g data-part="tip-l">
          <rect data-fill="solid" x="3" y="2.5" width="18" height="19" rx="2" />
          <path data-fill="cutout" d="M3 12h18" />
          <g data-part="u1">
            <path data-fill="cutout" d="M6.5 12V6.5" />
          </g>
          <g data-part="u2">
            <path data-fill="cutout" d="M9.5 12V7.5" />
          </g>
          <g data-part="u3">
            <path data-fill="cutout" d="M12.5 12V6.5" />
          </g>
          <g data-part="u4">
            <path data-fill="cutout" d="M17.5 12 15 7" />
          </g>
          <g data-part="d1">
            <path data-fill="cutout" d="M6.5 21.5l2.5-5" />
          </g>
          <g data-part="d2">
            <path data-fill="cutout" d="M11.5 21.5V16" />
          </g>
          <g data-part="d3">
            <path data-fill="cutout" d="M14.5 21.5V17" />
          </g>
          <g data-part="d4">
            <path data-fill="cutout" d="M17.5 21.5V16" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Library 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LibraryIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="library-3">
      <g data-part="clank">
        <path d="M1.5 7 0 5.5M22.5 7 24 5.5M12 .5v-2" />
      </g>
      <g data-part="hall">
        <path data-fill="solid" d="M4 9v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9" />
        <g data-part="emblem">
          <g data-part="pg-l">
            <path data-fill="knockout" d="M12 13.5c-1.4-1-3.2-1.2-5-.7v5c1.8-.5 3.6-.3 5 .7z" />
          </g>
          <g data-part="pg-r">
            <path data-fill="knockout" d="M12 13.5c1.4-1 3.2-1.2 5-.7v5c-1.8-.5-3.6-.3-5 .7z" />
          </g>
        </g>
        <g data-part="roof">
          <path data-fill="knockout" d="M12 3 21.5 9h-19z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
