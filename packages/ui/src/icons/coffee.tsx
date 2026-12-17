import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Coffee, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CoffeeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee">
      <g data-part="steam-1">
        <path d="M8.5 6.5c-1-1 1-2 0-3.2" />
      </g>
      <g data-part="steam-2">
        <path d="M11.5 6.5c-1-1 1-2 0-3.2" />
      </g>
      <g data-part="steam-3">
        <path d="M14.5 6.5c-1-1 1-2 0-3.2" />
      </g>
      <g data-part="heart">
        <path data-fill="solid" d="M12 4.3l-1.4-1.4a.9.9 0 0 1 1.4-1.1.9.9 0 0 1 1.4 1.1z" />
      </g>
      <g data-part="cup">
        <path data-fill="solid" d="M5 9h11v6.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 15.5z" />
        <path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" />
      </g>
      <g data-part="saucer">
        <path d="M3 21.5h15" />
      </g>
    </AnimatedIcon>
  );
}

/** Coffee 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CoffeeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee-2">
      <g data-part="splash">
        <path d="M9 5.5 8 3.2M12 5V2.2M15 5.5l1-2.3" />
      </g>
      <g data-part="cup">
        <path data-fill="solid" d="M7 7.5l1.1 12.1a1.6 1.6 0 0 0 1.6 1.4h4.6a1.6 1.6 0 0 0 1.6-1.4L17 7.5" />
        <path data-fill="cutout" d="M7.6 12h8.8M8 16h8" />
        <g data-part="lid">
          <path data-fill="solid" d="M7.5 7.5l.6-2.6a1 1 0 0 1 1-.8h5.8a1 1 0 0 1 1 .8l.6 2.6" />
          <path d="M5.8 7.5h12.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Coffee 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CoffeeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee-3">
      <g data-part="dust-l">
        <path d="M6.5 19.6c-1.2-.2-2 .3-2.4 1.1" />
      </g>
      <g data-part="dust-r">
        <path d="M17.5 19.6c1.2-.2 2 .3 2.4 1.1" />
      </g>
      <g data-part="jump">
        <g data-part="bean">
          <path data-fill="solid" d="M6.34 17.66A5.5 8 45 1 1 17.66 6.34 5.5 8 45 1 1 6.34 17.66z" />
          <path
            data-fill="cutout"
            data-part="crease"
            pathLength="1"
            d="M7.8 16.2C11.5 16 9.5 12.5 12 12s.5-4 4.2-4.2"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
