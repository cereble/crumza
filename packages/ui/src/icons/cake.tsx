import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cake, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CakeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake">
      <g data-part="gust">
        <path d="M-2 2.5h5M-3 5h4" />
      </g>
      <g data-part="smoke">
        <path d="M7 4.5c-.8-.8.8-1.7 0-2.5M12 4.5c-.8-.8.8-1.7 0-2.5M17 4.5c-.8-.8.8-1.7 0-2.5" />
      </g>
      <g data-part="cake">
        <path d="M7 7.5V11M12 7.5V11M17 7.5V11" />
        <g data-part="f1">
          <path data-fill="solid" d="M7 1.8c.8 1 1 1.5 1 2a1 1 0 0 1-2 0c0-.5.2-1 1-2z" />
        </g>
        <g data-part="f2">
          <path data-fill="solid" d="M12 1.8c.8 1 1 1.5 1 2a1 1 0 0 1-2 0c0-.5.2-1 1-2z" />
        </g>
        <g data-part="f3">
          <path data-fill="solid" d="M17 1.8c.8 1 1 1.5 1 2a1 1 0 0 1-2 0c0-.5.2-1 1-2z" />
        </g>
        <path data-fill="solid" d="M3.5 20.5V13a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v7.5" />
        <path
          data-fill="cutout"
          d="M3.5 15.5c1.4 1.4 2.85 1.4 4.25 0s2.85-1.4 4.25 0 2.85 1.4 4.25 0 2.85-1.4 4.25 0"
        />
        <path d="M2 20.5h20" />
      </g>
    </AnimatedIcon>
  );
}

/** Cake 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CakeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake-2">
      <g data-part="dust">
        <path d="M2 21.5H.2M22 21.5h1.8" />
      </g>
      <g data-part="slice">
        <path data-fill="solid" d="M3.5 12 14.5 5.5a7.5 7.5 0 0 1 6 6.5z" />
        <path data-fill="solid" d="M3.5 12h17v7.5a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5z" />
        <path data-fill="cutout" d="M3.5 12h17" />
        <path data-fill="cutout" data-part="cream" pathLength="1" d="M3.5 16.5h17" />
        <g data-part="cherry">
          <g data-part="stem">
            <path d="M8.8 4.2 10 1.8" />
          </g>
          <circle data-fill="solid" cx="8.5" cy="5.7" r="1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Cake 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CakeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cake-3">
      <g data-part="glow">
        <path d="M8.65 2.21L6.68 1.86" />
        <path d="M9.81 0.2L8.53 -1.34" />
        <path d="M12 -0.6L12 -2.6" />
        <path d="M14.19 0.2L15.47 -1.34" />
        <path d="M15.35 2.21L17.32 1.86" />
      </g>
      <g data-part="t1">
        <rect data-fill="solid" x="3" y="15.5" width="18" height="6" rx="1.5" />
      </g>
      <g data-part="t2">
        <rect data-fill="solid" x="6" y="10" width="12" height="5.5" rx="1.5" />
        <path data-fill="cutout" d="M6 15.5h12" />
      </g>
      <g data-part="t3">
        <rect data-fill="solid" x="8.5" y="5.5" width="7" height="4.5" rx="1.5" />
        <path data-fill="cutout" d="M8.5 10h7" />
      </g>
      <g data-part="heart">
        <path
          data-fill="solid"
          d="M12 4.32s-1.65 -0.97 -1.65 -2.22A0.95 0.95 0 0 1 12 1.52a0.95 0.95 0 0 1 1.65 0.57c0 1.25 -1.65 2.22 -1.65 2.22z"
        />
      </g>
    </AnimatedIcon>
  );
}
