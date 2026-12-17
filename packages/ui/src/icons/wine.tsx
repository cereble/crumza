import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wine, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine">
      <g data-part="drops">
        <path d="M9.5 0.5h.01" />
        <path d="M14.5 -0.8h.01" />
      </g>
      <g data-part="glass">
        <path d="M8 2.5h8c1 2.8 1.5 5 1.5 7a5.5 5.5 0 0 1-11 0c0-2 .5-4.2 1.5-7z" />
        <g data-part="wine">
          <path data-fill="solid" d="M6.6 10.5h10.8A5.5 5.5 0 0 1 6.6 10.5z" />
        </g>
        <path d="M12 15v6.5M8 21.5h8" />
      </g>
    </AnimatedIcon>
  );
}

/** Wine 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WineIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine-2">
      <g data-part="pop">
        <path d="M9.18 2.97L7.11 2.22" />
        <path d="M10.28 1.54L9.02 -0.26" />
        <path d="M12 1L12 -1.2" />
        <path d="M13.72 1.54L14.98 -0.26" />
        <path d="M14.82 2.97L16.89 2.22" />
      </g>
      <g data-part="fizz">
        <path d="M10 1.5h.01" />
        <path d="M14.2 0.5h.01" />
      </g>
      <g data-part="bottle">
        <path
          data-fill="solid"
          d="M10 4.5v2.5c0 1.2-.6 2-1.4 2.8-.7.7-1.1 1.6-1.1 2.7v7.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5v-7.5c0-1.1-.4-2-1.1-2.7C14.6 9 14 8.2 14 7V4.5z"
        />
        <g data-part="label">
          <path data-fill="hole" d="M10.5 13.5h3v4.5h-3z" />
        </g>
        <g data-part="cork">
          <path data-fill="solid" d="M11 2h2v1.5h-2z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Wine 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WineIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wine-3">
      <g data-part="clink">
        <path d="M12 0.9v2.6M10.7 2.2h2.6" />
        <path d="M8.6 1.6 7.6.2M15.4 1.6l1-1.4" />
      </g>
      <g data-part="ting">
        <path d="M12 1.8V-.4" />
      </g>
      <g data-part="left">
        <path d="M3.9 3.72L10 4.8C10.04 6.33 9.88 7.82 9.62 9.3A3.5 3.5 0 0 1 2.72 8.08C2.98 6.6 3.34 5.15 3.9 3.72z" />
        <g data-part="wine-l">
          <path data-fill="solid" d="M2.82 9.69H9.52A3.5 3.5 0 0 1 2.82 9.69z" />
        </g>
        <path d="M5.56 12.14L4 21" />
        <path d="M1.83 20.62L6.17 21.38" />
      </g>
      <g data-part="right">
        <path d="M14 4.8L20.1 3.72C20.66 5.15 21.02 6.6 21.28 8.08A3.5 3.5 0 0 1 14.38 9.3C14.12 7.82 13.96 6.33 14 4.8z" />
        <g data-part="wine-r">
          <path data-fill="solid" d="M14.48 9.69H21.18A3.5 3.5 0 0 1 14.48 9.69z" />
        </g>
        <path d="M18.44 12.14L20 21" />
        <path d="M17.83 21.38L22.17 20.62" />
      </g>
    </AnimatedIcon>
  );
}
