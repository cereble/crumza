import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Brain, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BrainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brain">
      <g data-part="glow">
        <path d="M9.43 2.94L8.14 1.4" />
        <path d="M12 2L12 0" />
        <path d="M14.57 2.94L15.86 1.4" />
      </g>
      <g data-part="brain">
        <g data-part="left">
          <path
            data-fill="solid"
            d="M12 5A3 3 0 0 0 7 5.5A3 3 0 0 0 4 10A3 3 0 0 0 4.5 15A3 3 0 0 0 8 18.5A3 3 0 0 0 12 19z"
          />
          <path data-fill="cutout" d="M12 12H9.5a2 2 0 0 1-2-2" />
        </g>
        <g data-part="right">
          <path
            data-fill="solid"
            d="M12 5A3 3 0 0 1 17 5.5A3 3 0 0 1 20 10A3 3 0 0 1 19.5 15A3 3 0 0 1 16 18.5A3 3 0 0 1 12 19z"
          />
          <path data-fill="cutout" d="M12 12h2.5a2 2 0 0 0 2 2" />
          <path data-fill="cutout" d="M12 5.5v13" />
        </g>
      </g>
      <g data-part="zap">
        <path d="M13 3.5l-2 3.5h2.5l-2 3.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Brain 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BrainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brain-2">
      <g data-part="p1">
        <circle cx="18.5" cy="4.5" r="1.5" />
      </g>
      <g data-part="p2">
        <circle cx="19.5" cy="12" r="1.5" />
      </g>
      <g data-part="p3">
        <circle cx="18.5" cy="19.5" r="1.5" />
      </g>
      <g data-part="lobe">
        <path
          data-fill="solid"
          d="M12 5A3 3 0 0 0 7 5.5A3 3 0 0 0 4 10A3 3 0 0 0 4.5 15A3 3 0 0 0 8 18.5A3 3 0 0 0 12 19z"
        />
        <path data-fill="cutout" d="M9 9.5a2.5 2.5 0 0 0 0 5" />
      </g>
      <path data-part="t1" pathLength="1" d="M12 7.5h3.5l2-2" />
      <path data-part="t2" pathLength="1" d="M12 12h6" />
      <path data-part="t3" pathLength="1" d="M12 16.5h3.5l2 2" />
      <g data-part="n1">
        <circle data-fill="solid" cx="18.5" cy="4.5" r="1.5" />
      </g>
      <g data-part="n2">
        <circle data-fill="solid" cx="19.5" cy="12" r="1.5" />
      </g>
      <g data-part="n3">
        <circle data-fill="solid" cx="18.5" cy="19.5" r="1.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Brain 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BrainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="brain-3">
      <g data-part="beams">
        <path d="M2.86 5.3L1.13 4.3" />
        <path d="M6.3 1.86L5.3 0.13" />
        <path d="M11 0.6L11 -1.4" />
        <path d="M15.7 1.86L16.7 0.13" />
      </g>
      <g data-part="idea">
        <path d="M21 2.6v2.8M19.6 4h2.8" />
      </g>
      <g data-part="head">
        <path data-fill="solid" d="M7 21v-4.3A7.5 7.5 0 1 1 18.4 9l1.6 3.2h-1.5v2.3a2 2 0 0 1-2 2H15V21z" />
        <g data-part="mind">
          <path
            data-fill="hole"
            d="M8 11.5A2.2 2.2 0 0 1 7.5 8A2.2 2.2 0 0 1 10.5 6A2.2 2.2 0 0 1 14 7A2.2 2.2 0 0 1 14.5 10.5A2.2 2.2 0 0 1 11.5 12.5A2.2 2.2 0 0 1 8 11.5z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
