import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud sun, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudSunIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-sun">
      <g data-part="puff">
        <path d="M3.6 11.2 2.2 10M11.4 11.2l1.4-1.2" />
      </g>
      <g data-part="sun">
        <g data-part="rim">
          <path data-fill="solid" d="M11.14 11.04A4 4 0 0 0 16.69 13.63" />
        </g>
        <path data-fill="solid" d="M16.69 13.63A4 4 0 1 0 11.14 11.04" />
        <g data-part="beams">
          <path d="M9.8 7L8.5 6.25" />
          <path d="M13.07 4.32L12.59 2.9" />
          <path d="M17.3 4.46L17.87 3.07" />
          <path d="M20.38 7.35L21.73 6.68" />
          <path d="M20.8 11.55L22.24 11.94" />
        </g>
      </g>
      <g data-part="cloud">
        <path data-fill="knockout" d="M7.5 21A4.5 4.5 0 1 1 11.88 15.47A3 3 0 1 1 13.5 21z" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud sun 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudSunIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-sun-2">
      <g data-part="twinkle">
        <path d="M3 3.4v2.2M1.9 4.5h2.2" />
        <path d="M21 3.4v2.2M19.9 4.5h2.2" />
      </g>
      <g data-part="fan">
        <g data-part="r1">
          <path d="M5.94 9L4.38 8.1" />
        </g>
        <g data-part="r2">
          <path d="M8.5 6.44L7.6 4.88" />
        </g>
        <g data-part="r3">
          <path d="M12 5.5L12 3.7" />
        </g>
        <g data-part="r4">
          <path d="M15.5 6.44L16.4 4.88" />
        </g>
        <g data-part="r5">
          <path d="M18.06 9L19.62 8.1" />
        </g>
      </g>
      <g data-part="dome">
        <path data-fill="solid" d="M7 12.5a5 5 0 0 1 10 0" />
      </g>
      <g data-part="cloud">
        <path
          data-fill="knockout"
          d="M5.5 21A3 3 0 1 1 6.91 15.35A3.5 3.5 0 0 1 12.92 15.07A3.2 3.2 0 0 1 17.28 15.26A3 3 0 1 1 18.5 21z"
        />
      </g>
    </AnimatedIcon>
  );
}
