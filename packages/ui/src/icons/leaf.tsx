import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Leaf, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LeafIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="leaf">
      <g data-part="gust-1">
        <path d="M1.5 5.5h5" />
      </g>
      <g data-part="gust-2">
        <path d="M14.5 21h6" />
      </g>
      <g data-part="leaf">
        <path d="M3 21l2.5-2.5" />
        <path data-fill="solid" d="M5.5 18.5C3 11 9 4 20 4c0 11-7 17-14.5 14.5z" />
        <path data-fill="cutout" data-part="rib" pathLength="1" d="M5.5 18.5 14 10" />
      </g>
    </AnimatedIcon>
  );
}

/** Leaf 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LeafIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="leaf-2">
      <g data-part="twinkle">
        <path d="M19.5 12.3v2.4M18.3 13.5h2.4" />
        <path d="M5 3.5v2M4 4.5h2" />
      </g>
      <g data-part="soil">
        <path d="M7 21h10" />
      </g>
      <path data-part="stem" pathLength="1" d="M12 21V10.5" />
      <g data-part="leaf-l">
        <path data-fill="solid" d="M12 13.5C8 13.5 5 11.5 4.5 7.5c4 0 7 2 7.5 6z" />
      </g>
      <g data-part="leaf-r">
        <path data-fill="solid" d="M12 10.5c0-4 3-6.5 7.5-6.5 0 4-3 6.5-7.5 6.5z" />
      </g>
    </AnimatedIcon>
  );
}

/** Leaf 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LeafIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="leaf-3">
      <g data-part="breeze-1">
        <path d="M1.5 7q2.5-2 5 0" />
      </g>
      <g data-part="breeze-2">
        <path d="M17 20q2.5-2 5 0" />
      </g>
      <g data-part="leaf">
        <path d="M12 18.5v3" />
        <path
          data-fill="solid"
          d="M12 2.5l2 4 2.5-1-.5 4.5 4-1-1.5 3.5 2 1.5-5.5 3.5-3 1-3-1L3.5 14l2-1.5L4 9l4 1-.5-4.5 2.5 1z"
        />
        <path data-fill="cutout" d="M12 18V9.5M8.5 11.5 12 14.5l3.5-3" />
      </g>
    </AnimatedIcon>
  );
}
