import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Gift, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GiftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift">
      <g data-part="confetti">
        <path d="M5.42 6.61L3.17 5.79" />
        <path d="M8.50 2.94L7.30 0.86" />
        <path d="M15.50 2.94L16.70 0.86" />
        <path d="M18.58 6.61L20.83 5.79" />
      </g>
      <g data-part="box">
        <path data-fill="solid" d="M5 11h14v8.5A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5z" />
        <path data-fill="cutout" d="M12 11v10" />
      </g>
      <g data-part="lid">
        <rect data-fill="solid" x="3.5" y="7.5" width="17" height="3.5" rx="1" />
        <path data-fill="cutout" d="M12 7.5v3.5" />
        <g data-part="bow">
          <path data-fill="solid" d="M12 7.5C10.5 4 7 4 7.5 6s3 1.5 4.5 1.5z" />
          <path data-fill="solid" d="M12 7.5c1.5-3.5 5-3.5 4.5-1.5s-3 1.5-4.5 1.5z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Gift 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GiftIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift-2">
      <g data-part="confetti">
        <path d="M8.24 4.63L6.36 3.95" />
        <path d="M9.71 2.72L8.56 1.09" />
        <path d="M12 2L12 0" />
        <path d="M14.29 2.72L15.44 1.09" />
        <path d="M15.76 4.63L17.64 3.95" />
      </g>
      <g data-part="gift">
        <rect data-fill="solid" x="4.5" y="10" width="15" height="11" rx="1.5" />
        <path data-fill="cutout" d="M12 10v11" />
        <g data-part="bow-l">
          <path data-fill="solid" d="M12 10C9 10 6.5 9 6.5 7.3S8.3 5 9.8 5.8 12 8.5 12 10z" />
        </g>
        <g data-part="bow-r">
          <path data-fill="solid" d="M12 10c3 0 5.5-1 5.5-2.7S15.7 5 14.2 5.8 12 8.5 12 10z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Gift 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GiftIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="gift-3">
      <g data-part="glint">
        <path d="M20.5 2.2v2.6M19.2 3.5h2.6" />
        <path d="M3.5 20v2M2.5 21h2" />
      </g>
      <g data-part="toss">
        <g data-part="card">
          <rect data-fill="solid" x="2.5" y="6.5" width="19" height="12.5" rx="2.5" />
          <path data-fill="cutout" d="M8.5 6.5v12.5" />
          <path data-fill="cutout" d="M2.5 12.5h19" />
          <g data-part="bow">
            <path data-fill="solid" d="M8.5 6.5C7.2 3.4 4.5 3.7 4.9 5.2s2.4 1.3 3.6 1.3z" />
            <path data-fill="solid" d="M8.5 6.5c1.3-3.1 4-2.8 3.6-1.3S9.7 6.5 8.5 6.5z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
