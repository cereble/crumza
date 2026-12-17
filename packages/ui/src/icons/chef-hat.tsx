import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chef hat, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChefHatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef-hat">
      <g data-part="burst">
        <path d="M3.17 3.9L1.43 2.9" />
        <path d="M6.9 0.17L5.9 -1.57" />
        <path d="M12 -1.2L12 -3.2" />
        <path d="M17.1 0.17L18.1 -1.57" />
        <path d="M20.83 3.9L22.57 2.9" />
      </g>
      <g data-part="hat">
        <g data-part="crown">
          <path data-fill="solid" d="M6.5 16.5v-2.2A4.5 4.5 0 0 1 7.2 5.6a5 5 0 0 1 9.6 0 4.5 4.5 0 0 1 .7 8.7v2.2z" />
        </g>
        <path data-fill="solid" d="M6.5 16.5v3a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3z" />
        <path data-fill="cutout" d="M6.5 16.5h11" />
      </g>
    </AnimatedIcon>
  );
}

/** Chef hat 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChefHatIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef-hat-2">
      <g data-part="spark">
        <path d="M3 6.8v2.4M1.8 8h2.4" />
        <path d="M21 6.8v2.4M19.8 8h2.4" />
      </g>
      <g data-part="face">
        <path d="M6.5 13v3a5.5 5.5 0 0 0 11 0v-3" />
        <g data-part="eyes">
          <path d="M9.8 14.7v1.4M14.2 14.7v1.4" />
        </g>
        <g data-part="tache">
          <path d="M12 17.7c-.8 1.3-2.4 1.5-3.6-.1M12 17.7c.8 1.3 2.4 1.5 3.6-.1" />
        </g>
      </g>
      <g data-part="hat">
        <path data-fill="solid" d="M6.5 13v-1.3a3.8 3.8 0 0 1 1-6.4 4.6 4.6 0 0 1 9 0 3.8 3.8 0 0 1 1 6.4V13z" />
      </g>
    </AnimatedIcon>
  );
}

/** Chef hat 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChefHatIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chef-hat-3">
      <g data-part="echo">
        <circle cx="12" cy="12" r="10" />
      </g>
      <g data-part="glint">
        <path d="M2.2 1.9v2.2M1.1 3h2.2" />
        <path d="M21.8 19.9v2.2M20.7 21h2.2" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="10" />
        <g data-part="hat">
          <path data-fill="hole" d="M8.5 17.5v-3.6a3.4 3.4 0 0 1 .6-6 3.6 3.6 0 0 1 5.8 0 3.4 3.4 0 0 1 .6 6v3.6z" />
          <path d="M8.5 14.5h7" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
