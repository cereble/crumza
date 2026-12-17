import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pencil, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PencilIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil">
      <g data-part="crumbs">
        <path d="M2 22.5h.01" />
        <path d="M6 23h.01" />
        <path d="M9.5 22.5h.01" />
      </g>
      <g data-part="tap">
        <path d="M1.94 22.06L0.81 23.19" />
        <path d="M1.3 20.5L-0.3 20.5" />
        <path d="M1.94 18.94L0.81 17.81" />
      </g>
      <g data-part="pencil">
        <path data-fill="solid" d="M3.5 20.5 5 16 16.5 4.5a2.12 2.12 0 0 1 3 3L8 19z" />
        <path data-fill="cutout" d="M5 16l3 3M14.5 6.5l3 3" />
      </g>
    </AnimatedIcon>
  );
}

/** Pencil 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PencilIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil-2">
      <g data-part="curl-l">
        <path d="M6.5 17.5c-1.6-.6-3 .2-3 1.6s1.4 1.8 2.2 1" />
      </g>
      <g data-part="curl-r">
        <path d="M17.5 17.5c1.6-.6 3 .2 3 1.6s-1.4 1.8-2.2 1" />
      </g>
      <g data-part="glint">
        <path
          data-fill="solid"
          d="M17 17.3Q17.44 19.06 19.2 19.5Q17.44 19.94 17 21.7Q16.56 19.94 14.8 19.5Q16.56 19.06 17 17.3z"
        />
      </g>
      <g data-part="lift">
        <g data-part="pencil">
          <path data-fill="solid" d="M12 21.5 7.5 14V4.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2V14z" />
          <path data-fill="cutout" d="M7.5 7h9M7.5 14c1.5-1.4 3-1.4 4.5 0 1.5-1.4 3-1.4 4.5 0" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pencil 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PencilIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil-3">
      <g data-part="puff">
        <path d="M4 11 2.5 9.5M20 11l1.5-1.5" />
      </g>
      <g data-part="pen-a">
        <path data-fill="solid" d="M7 12.5V7l1.5-3.5L10 7v5.5z" />
        <path data-fill="cutout" d="M7 7h3" />
      </g>
      <g data-part="pen-b">
        <path data-fill="solid" d="M13.5 12.5v-5a1.5 1.5 0 0 1 3 0v5z" />
        <path data-fill="cutout" d="M13.5 9.5h3" />
      </g>
      <g data-part="cup">
        <path data-fill="solid" d="M5.5 12.5h13l-1 7a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7z" />
        <path data-fill="cutout" d="M6.5 12.5h11" />
      </g>
    </AnimatedIcon>
  );
}
