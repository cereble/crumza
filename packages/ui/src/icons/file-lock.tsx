import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** File lock, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FileLockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock">
      <g data-part="shock">
        <path d="M2.5 9H.5M2.5 15H0M21.5 11h2M21.5 16.5H24" />
      </g>
      <g data-part="page">
        <path data-fill="solid" d="M14.5 2h-8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7z" />
        <path data-fill="cutout" d="M14.5 2v5h5" />
        <g data-part="lock">
          <path data-fill="cutout" d="M10 13.5V12a2 2 0 0 1 4 0v1.5" />
          <rect data-fill="hole" x="8.5" y="13.5" width="7" height="5" rx="1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** File lock 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FileLockIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock-2">
      <g data-part="dust">
        <path d="M12 23h-2M23 23h2" />
      </g>
      <g data-part="glint">
        <path d="M21 3.6v2.8M19.6 5h2.8" />
      </g>
      <g data-part="page">
        <path d="M10 20.5H5.5a2 2 0 0 1-2-2v-14.5a2 2 0 0 1 2-2h5L16 7.5v1" />
        <path d="M10.5 2v5.5H16" />
        <path data-part="l1" pathLength="1" d="M7 11.5h4.5" />
        <path data-part="l2" pathLength="1" d="M7 15.5h2.5" />
      </g>
      <g data-part="lock">
        <path d="M15.25 15.5v-1.75a2.25 2.25 0 0 1 4.5 0v1.75" />
        <rect data-fill="solid" x="13" y="15.5" width="9" height="6.5" rx="2" />
        <path data-fill="hole" d="M17.5 18.75h.01" />
      </g>
    </AnimatedIcon>
  );
}

/** File lock 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FileLockIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="file-lock-3">
      <g data-part="snap">
        <path d="M13.07 23.5L14.6 24.79" />
        <path d="M12 24L12 26" />
        <path d="M10.93 23.5L9.4 24.79" />
      </g>
      <g data-part="all">
        <g data-part="shackle">
          <path d="M8 9.5V7a4 4 0 0 1 8 0v2.5" />
        </g>
        <g data-part="sheet">
          <path
            data-fill="solid"
            d="M7 9.5h10a2.5 2.5 0 0 1 2.5 2.5v6.5L16 22H7a2.5 2.5 0 0 1-2.5-2.5V12A2.5 2.5 0 0 1 7 9.5z"
          />
          <path data-fill="cutout" d="M19.5 18.5H16V22" />
          <path data-fill="cutout" data-part="l1" pathLength="1" d="M8.5 13.5h7" />
          <path data-fill="cutout" data-part="l2" pathLength="1" d="M8.5 17h4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
