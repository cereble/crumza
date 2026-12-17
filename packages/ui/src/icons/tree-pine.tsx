import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tree pine, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TreePineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine">
      <g data-part="snow-l">
        <path d="M4.5 8.5h.01" />
      </g>
      <g data-part="snow-r">
        <path d="M19.5 8.5h.01" />
      </g>
      <g data-part="snow-t">
        <path d="M17 3h.01" />
      </g>
      <path d="M12 18.5V22" />
      <g data-part="crown">
        <path data-fill="solid" d="M12 2.5 16.5 8H15l4 5h-1.5l4 5.5h-19l4-5.5H5l4-5H7.5z" />
      </g>
    </AnimatedIcon>
  );
}

/** Tree pine 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TreePineIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine-2">
      <g data-part="dust">
        <path d="M15 20.5h-1.2M22 20.5h1.2" />
      </g>
      <path d="M2 20.5h9M15.5 20.5h6" />
      <g data-part="big">
        <path d="M7.5 16.5v4" />
        <path data-fill="solid" d="M7.5 3l4 6H10l3 7.5H2L5 9H3.5z" />
      </g>
      <g data-part="small">
        <path d="M18.5 16.5v4" />
        <path data-fill="solid" d="M18.5 10l3 6.5h-6z" />
      </g>
    </AnimatedIcon>
  );
}

/** Tree pine 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TreePineIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine-3">
      <g data-part="glint">
        <path d="M8 4L6 4" />
        <path d="M9.17 1.17L7.76 -0.24" />
        <path d="M12 0L12 -2" />
        <path d="M14.83 1.17L16.24 -0.24" />
        <path d="M16 4L18 4" />
      </g>
      <g data-part="star">
        <path data-fill="solid" d="M12 1.5Q12.55 3.45 14.5 4Q12.55 4.55 12 6.5Q11.45 4.55 9.5 4Q11.45 3.45 12 1.5z" />
      </g>
      <path d="M12 19.5V22" />
      <g data-part="tree">
        <path data-fill="solid" d="M12 8.5 19.5 19.5h-15z" />
        <g data-part="l1">
          <path data-fill="cutout" d="M12 13h.01" />
        </g>
        <g data-part="l2">
          <path data-fill="cutout" d="M9.5 16.5h.01" />
        </g>
        <g data-part="l3">
          <path data-fill="cutout" d="M14.5 16.5h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
