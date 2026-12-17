import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Train, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train">
      <g data-part="track">
        <path d="M10.4 12 7 21.5M13.6 12 17 21.5" />
        <path d="M9.3 15h5.4M8.2 18.2h7.6" />
      </g>
      <g data-part="beam">
        <path d="M4.2 16.2 1 18.4M3.8 13H0.2M19.8 16.2l3.2 2.2M20.2 13h3.6" />
      </g>
      <g data-part="train">
        <path d="M8.5 18.5 6.5 21.5M15.5 18.5l2 3" />
        <path
          data-fill="solid"
          d="M7.5 2.5h9a3 3 0 0 1 3 3V16a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 4.5 16V5.5a3 3 0 0 1 3-3z"
        />
        <rect data-fill="hole" x="7.5" y="5.5" width="9" height="5" rx="1.5" />
        <g data-part="lamp-l">
          <path data-fill="cutout" d="M8 14.5h.01" />
        </g>
        <g data-part="lamp-r">
          <path data-fill="cutout" d="M16 14.5h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Train 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train-2">
      <g data-part="puff-1">
        <circle cx="16" cy="2.5" r="1.3" />
      </g>
      <g data-part="puff-2">
        <circle cx="16" cy="2.5" r="1.3" />
      </g>
      <g data-part="puff-3">
        <circle cx="16" cy="2.5" r="1.3" />
      </g>
      <g data-part="loco">
        <g data-part="funnel">
          <path data-fill="solid" d="M14.5 8.5 14 4.5h4l-.5 4" />
        </g>
        <path data-fill="solid" d="M3 14.5V6a1 1 0 0 1 1-1h5.5a1 1 0 0 1 1 1v2.5H18.5A2.5 2.5 0 0 1 21 11v3.5z" />
        <rect data-fill="hole" x="5.25" y="7.5" width="3" height="3" rx="0.6" />
        <circle data-fill="knockout" cx="7" cy="17" r="2.5" />
        <circle data-fill="knockout" cx="13.5" cy="17.5" r="2" />
        <circle data-fill="knockout" cx="18.5" cy="17.5" r="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Train 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="train-3">
      <path d="M2 18.5h20" />
      <g data-part="spark">
        <path d="M11.9 9.94L12.9 8.21" />
        <path d="M12.8 11.5L14.8 11.5" />
        <path d="M11.9 13.06L12.9 14.79" />
        <path d="M10.1 13.06L9.1 14.79" />
        <path d="M9.2 11.5L7.2 11.5" />
        <path d="M10.1 9.94L9.1 8.21" />
      </g>
      <g data-part="toot">
        <path d="M16 3.5v-2M18.6 4.2l1.2-1.7M13.4 4.2l-1.2-1.7" />
      </g>
      <g data-part="wagon">
        <path d="M4.4 15.2h.01M7.6 15.2h.01" />
        <rect data-fill="solid" x="2.5" y="6" width="7" height="7.5" rx="1.2" />
        <path data-fill="cutout" d="M5 9h2" />
      </g>
      <g data-part="engine">
        <g data-part="link">
          <path d="M9.5 11.5h3" />
        </g>
        <path d="M14.6 15.2h.01M19.2 15.2h.01" />
        <path
          data-fill="solid"
          d="M12.5 13.5V7a1 1 0 0 1 1-1h3.9a2 2 0 0 1 1.7.9l2.1 3.2a2 2 0 0 1 .3 1.1v1.3a1 1 0 0 1-1 1z"
        />
        <path data-fill="cutout" d="M15 9h2.3" />
      </g>
    </AnimatedIcon>
  );
}
