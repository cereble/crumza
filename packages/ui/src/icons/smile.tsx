import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Smile, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SmileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile">
      <g data-part="glee">
        <path d="M2.65 6.6L0.91 5.6" />
        <path d="M6.6 2.65L5.6 0.91" />
        <path d="M12 1.2L12 -0.8" />
        <path d="M17.4 2.65L18.4 0.91" />
        <path d="M21.35 6.6L23.09 5.6" />
      </g>
      <g data-part="face">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="eyes">
          <path data-fill="cutout" d="M9 8.5v1.5M15 8.5v1.5" />
        </g>
        <g data-part="mouth">
          <path data-fill="cutout" d="M8 14c1 1.4 2.4 2.1 4 2.1s3-.7 4-2.1" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Smile 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SmileIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile-2">
      <g data-part="ha-l">
        <path d="M2.2 5.8.6 4.6M1.4 9.6H-.6" />
      </g>
      <g data-part="ha-r">
        <path d="M21.8 5.8l1.6-1.2M22.6 9.6h2" />
      </g>
      <g data-part="face">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5.5" />
        <g data-part="eyes">
          <path data-fill="cutout" d="M7 10a1.75 1.75 0 0 1 3.5 0M13.5 10a1.75 1.75 0 0 1 3.5 0" />
        </g>
        <g data-part="mouth">
          <path data-fill="hole" d="M8 13h8a4 4 0 0 1-8 0z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Smile 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SmileIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile-3">
      <g data-part="glint">
        <path d="M21.5 1.5v3M20 3h3" />
      </g>
      <g data-part="face">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="eyes">
          <path data-fill="cutout" d="M8.75 10.5v1" />
          <g data-part="wink">
            <path data-fill="cutout" d="M15.25 10.5v1" />
          </g>
        </g>
        <g data-part="mouth">
          <path data-fill="cutout" d="M8.5 15.25c1 1.2 2.2 1.75 3.5 1.75s2.5-.55 3.5-1.75" />
        </g>
        <g data-part="shades">
          <path data-fill="cutout" d="M5.5 8.5h13" />
          <path data-fill="hole" d="M6.5 8.5h4.5v1a2.25 2.25 0 0 1-4.5 0z" />
          <path data-fill="hole" d="M13 8.5h4.5v1a2.25 2.25 0 0 1-4.5 0z" />
          <path data-fill="cutout" d="M8 9.8h1.5M14.5 9.8h1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
