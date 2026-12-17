import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Globe, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GlobeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe">
      <g data-part="globe">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <path data-fill="cutout" d="M3 12h18" />
        <g data-part="meridian">
          <path
            data-fill="cutout"
            d="M12 3c-2.4 2.4-3.6 5.4-3.6 9s1.2 6.6 3.6 9c2.4-2.4 3.6-5.4 3.6-9S14.4 5.4 12 3z"
          />
        </g>
        <g data-part="meridian-2">
          <path
            data-fill="cutout"
            d="M12 3c-2.4 2.4-3.6 5.4-3.6 9s1.2 6.6 3.6 9c2.4-2.4 3.6-5.4 3.6-9S14.4 5.4 12 3z"
          />
        </g>
      </g>
      <g data-part="orbit">
        <circle data-fill="solid" cx="21.5" cy="12" r="0.9" />
      </g>
    </AnimatedIcon>
  );
}

/** Globe 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GlobeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe-2">
      <g data-part="whoosh">
        <path d="M2 6.5h2.5M1 10h3M2 13.5h2.5" />
      </g>
      <g data-part="tilt">
        <path d="M16.5 3.5A8.5 8.5 0 0 1 12.5 18.4v3.1" />
        <g data-part="ball">
          <circle data-fill="solid" cx="11" cy="10" r="6" />
          <path data-fill="cutout" d="M5 10h12" />
          <g data-part="mer">
            <path
              data-fill="cutout"
              d="M11 4c-1.9 1.7-2.8 3.7-2.8 6s.9 4.3 2.8 6c1.9-1.7 2.8-3.7 2.8-6S12.9 5.7 11 4z"
            />
          </g>
        </g>
      </g>
      <g data-part="stand">
        <path d="M8.5 21.5h8" />
      </g>
    </AnimatedIcon>
  );
}

/** Globe 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function GlobeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="globe-3">
      <g data-part="stars">
        <path d="M4 3.3v2.4M2.8 4.5h2.4" />
        <path d="M20.5 18.5v2M19.5 19.5h2" />
      </g>
      <g data-part="moon">
        <circle data-fill="solid" cx="12" cy="1.5" r="0.9" />
      </g>
      <g data-part="planet">
        <circle data-fill="solid" cx="12" cy="12" r="5.8" />
      </g>
      <g data-part="ring">
        <path d="M15.69 7.52A10 3.4 -20 0 1 21.4 8.58 10 3.4 -20 0 1 17.7 13.06M8.31 16.48A10 3.4 -20 0 1 2.6 15.42 10 3.4 -20 0 1 6.3 10.94" />
        <path data-fill="cutout" d="M8.31 16.48A10 3.4 -20 0 0 17.7 13.06" />
      </g>
    </AnimatedIcon>
  );
}
