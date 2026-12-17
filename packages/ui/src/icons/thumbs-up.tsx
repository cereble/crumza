import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thumbs up, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ThumbsUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-up">
      <g data-part="hand">
        <path
          data-fill="solid"
          d="M7 10.5l4-7.5a2 2 0 0 1 2.9 2.2L13 9.5h5.4a2 2 0 0 1 2 2.4l-1.3 6.6a2.5 2.5 0 0 1-2.5 2H4.5a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5H7"
        />
        <path data-fill="cutout" d="M7 10.5v10" />
      </g>
      <g data-part="s1">
        <path d="M4 2.7v2.6M2.7 4h2.6" />
      </g>
      <g data-part="s2">
        <path d="M20.5 2.4v2.2M19.4 3.5h2.2" />
      </g>
      <g data-part="ring">
        <circle cx="12" cy="12" r="9.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Thumbs up 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ThumbsUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-up-2">
      <g data-part="s1">
        <path d="M20.8 2.9v2.6M19.5 4.2h2.6" />
      </g>
      <g data-part="s2">
        <path d="M16.5 0.6v2M15.5 1.6h2" />
      </g>
      <g data-part="cuff">
        <rect data-fill="solid" x="2.3" y="10.5" width="3.2" height="10" rx="1.2" />
      </g>
      <g data-part="toss">
        <g data-part="hand">
          <path
            data-fill="solid"
            d="M7.6 11.5l3.6-6.9a1.9 1.9 0 0 1 3.5 1.3L14 9.5h4.9a2.2 2.2 0 0 1 2.2 2.7l-1.3 6a2.6 2.6 0 0 1-2.5 2.3H7.6z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Thumbs up 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ThumbsUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-up-3">
      <g data-part="shadow">
        <path d="M8 22.2h8" />
      </g>
      <g data-part="burst">
        <path d="M17.4 2.65L18.5 0.74" />
        <path d="M22.8 12L25 12" />
        <path d="M17.4 21.35L18.5 23.26" />
        <path d="M6.6 21.35L5.5 23.26" />
        <path d="M1.2 12L-1 12" />
        <path d="M6.6 2.65L5.5 0.74" />
      </g>
      <g data-part="toss">
        <g data-part="coin">
          <circle data-fill="solid" cx="12" cy="12" r="9" />
          <g data-part="thumb">
            <path
              data-fill="cutout"
              d="M9 11.8l2.2-4.2a1.2 1.2 0 0 1 2.2.8l-.5 2.3h2.6a1.4 1.4 0 0 1 1.4 1.7l-.7 3.2a1.7 1.7 0 0 1-1.7 1.4H9z"
            />
            <path data-fill="cutout" d="M7.2 12v5" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
