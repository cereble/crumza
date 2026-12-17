import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pizza, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PizzaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza">
      <g data-part="heat">
        <path d="M8 3c-.8-.8.8-1.7 0-2.5M16 3c-.8-.8.8-1.7 0-2.5" />
      </g>
      <g data-part="drip">
        <path d="M12 23h.01" />
      </g>
      <g data-part="slice">
        <path data-fill="solid" d="M12 21 3.5 7a17 17 0 0 1 17 0z" />
        <path data-fill="cutout" d="M5.3 10a14 14 0 0 1 13.4 0" />
        <g data-part="p1">
          <path data-fill="cutout" d="M10 13.2h.01" />
        </g>
        <g data-part="p2">
          <path data-fill="cutout" d="M14 13.2h.01" />
        </g>
        <g data-part="p3">
          <path data-fill="cutout" d="M12 16.8h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pizza 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PizzaIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza-2">
      <g data-part="ripple">
        <circle cx="12" cy="12.5" r="8.5" />
      </g>
      <g data-part="pie">
        <path data-fill="solid" d="M12 12.5 16.25 5.14A8.5 8.5 0 1 1 7.75 5.14z" />
        <path data-fill="cutout" d="M7.2 11.5h.01" />
        <path data-fill="cutout" d="M16.8 11.5h.01" />
        <path data-fill="cutout" d="M9.3 16.8h.01" />
        <path data-fill="cutout" d="M14.7 16.8h.01" />
      </g>
      <g data-part="strings">
        <path d="M10.5 9.9V2.9M13.5 9.9V2.9" />
      </g>
      <g data-part="wedge">
        <path data-fill="knockout" d="M12 12.5 7.75 5.14a8.5 8.5 0 0 1 8.5 0z" />
        <path data-fill="cutout" d="M12 7.6h.01" />
      </g>
    </AnimatedIcon>
  );
}

/** Pizza 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PizzaIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pizza-3">
      <g data-part="steam">
        <path d="M8 2c-.8-.8.8-1.7 0-2.5M12 2c-.8-.8.8-1.7 0-2.5M16 2c-.8-.8.8-1.7 0-2.5" />
      </g>
      <g data-part="lines">
        <path d="M-1 8h4M-2.5 12h5M-1 16h4" />
      </g>
      <g data-part="box">
        <rect data-fill="solid" x="3" y="3.5" width="18" height="18" rx="3" />
        <g data-part="slice">
          <path data-fill="hole" d="M12 19 6.5 8.5a12 12 0 0 1 11 0z" />
          <path d="M8 11.2a9 9 0 0 1 8 0" />
          <path d="M12 14.6h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
