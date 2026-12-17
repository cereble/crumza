import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud lightning, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudLightningIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning">
      <g data-part="boom">
        <path d="M1.5 4a6 6 0 0 0 0 6M22.5 4a6 6 0 0 1 0 6" />
      </g>
      <g data-part="flash">
        <path d="M8.5 21.5h-2M13.5 21.5h2M9.2 23.4 8 24.6M12.8 23.4l1.2 1.2" />
      </g>
      <g data-part="flick">
        <path data-part="bolt" pathLength="1" d="M13 14l-2.75 3.75h3.5L11 21.5" />
      </g>
      <g data-part="cloud">
        <path
          data-fill="solid"
          d="M6 11.5A3.5 3.5 0 1 1 6.76 4.58A4 4 0 0 1 13.11 2.97A4 4 0 0 1 18.88 5.52A3 3 0 0 1 18.5 11.5z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud lightning 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudLightningIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning-2">
      <g data-part="clash">
        <path d="M12 3.2V1.4M9.4 3.8 8.4 2.3M14.6 3.8l1-1.5" />
      </g>
      <g data-part="flash">
        <path d="M8.5 21.5h-2M13.5 21.5h2M9.2 23.4 8 24.6M12.8 23.4l1.2 1.2" />
      </g>
      <g data-part="flick">
        <path data-part="bolt" pathLength="1" d="M13 12l-3 4.5h4l-3 5" />
      </g>
      <g data-part="left">
        <path data-fill="solid" d="M4.5 10.5A2.5 2.5 0 1 1 4.98 5.55A3.25 3.25 0 1 1 7.75 10.5z" />
      </g>
      <g data-part="right">
        <path data-fill="solid" d="M16.25 10.5A3.25 3.25 0 1 1 19.02 5.55A2.5 2.5 0 1 1 19.5 10.5z" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud lightning 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudLightningIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning-3">
      <g data-part="sparks">
        <path d="M7.5 21.5h-2M13.5 21.5h2M8.4 23.4l-1.3 1.3M12.6 23.4l1.3 1.3" />
      </g>
      <g data-part="lobe-l">
        <path data-fill="solid" d="M9.36 8.71A4 4 0 1 0 6.5 15.5H11.2" />
      </g>
      <g data-part="lobe-r">
        <path data-fill="solid" d="M12.98 6.95A5 5 0 1 1 16.5 15.5H14.5" />
      </g>
      <g data-part="bolt">
        <path data-fill="knockout" d="M13.5 2.5 6.5 13h5l-1 8.5 7-10.5h-5z" />
      </g>
    </AnimatedIcon>
  );
}
