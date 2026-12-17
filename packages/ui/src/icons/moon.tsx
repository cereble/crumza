import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Moon, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MoonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="moon">
      <g data-part="star-1">
        <path d="M4.5 3.8v2.4M3.3 5h2.4" />
      </g>
      <g data-part="star-2">
        <path d="M19 3v2M18 4h2" />
      </g>
      <g data-part="star-3">
        <path d="M21 8.6v1.8M20.1 9.5h1.8" />
      </g>
      <g data-part="shoot">
        <path d="M2.5 2.5l3.5 1.6" />
      </g>
      <g data-part="moon">
        <path data-fill="solid" d="M20 14.5A8.5 8.5 0 1 1 9.5 4a8 8 0 0 0 10.5 10.5z" />
      </g>
    </AnimatedIcon>
  );
}

/** Moon 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MoonIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="moon-2">
      <g data-part="moon">
        <path data-fill="solid" d="M19 15.5A8 8 0 1 1 8.5 5a7.5 7.5 0 0 0 10.5 10.5z" />
      </g>
      <g data-part="orbit">
        <g data-part="trail">
          <path d="M13.7 4.3h.01" />
          <path d="M10.2 4.2h.01" />
          <path d="M7.1 5.4h.01" />
        </g>
        <g data-part="star">
          <path
            data-fill="solid"
            d="M17.5 3.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3z"
          />
        </g>
      </g>
      <g data-part="glint">
        <path d="M20.33 3.67L21.6 2.4" />
        <path d="M20.33 9.33L21.6 10.6" />
        <path d="M14.67 9.33L13.4 10.6" />
        <path d="M14.67 3.67L13.4 2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Moon 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MoonIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="moon-3">
      <g data-part="stars">
        <path d="M4.5 4.5h.01" />
        <path d="M8.5 2.5h.01" />
      </g>
      <g data-part="moon">
        <path data-fill="solid" d="M3.95 9.93A7.5 7.5 0 0 0 18.05 15.07A9.5 9.5 0 0 1 3.95 9.93z" />
      </g>
      <g data-part="z-small">
        <path d="M11.5 7.5h2.5l-2.5 2.5h2.5" />
      </g>
      <g data-part="z-big">
        <path d="M15.5 2.5h4.5l-4.5 4.5h4.5" />
      </g>
    </AnimatedIcon>
  );
}
