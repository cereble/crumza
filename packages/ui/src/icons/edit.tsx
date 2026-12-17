import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Edit, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function EditIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit">
      <path data-part="line" pathLength="1" d="M11 20.1c1-1.5 2 1.5 3 0s2 1.5 3 0 1.9 1.2 3 .1" />
      <g data-part="pencil">
        <path
          data-fill="solid"
          d="M5 19l.95-4.45L15.9 4.6a1.6 1.6 0 0 1 2.3 0l1.2 1.2a1.6 1.6 0 0 1 0 2.3L9.45 18.05z"
        />
        <path data-fill="cutout" d="M14.6 5.3l4.1 4.1" />
      </g>
      <g data-part="spark">
        <path d="M20.6 15.2v2.4M19.400000000000002 16.4h2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Edit 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function EditIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit-2">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M11.5 3.5H6A2.5 2.5 0 0 0 3.5 6v12A2.5 2.5 0 0 0 6 20.5h12a2.5 2.5 0 0 0 2.5-2.5v-5.5"
        />
      </g>
      <path
        data-fill="cutout"
        data-part="ink"
        pathLength="1"
        d="M6.8 17.2c1.4-2.6 2.4 1.4 3.8-.2s2-2.4 3.4-.4 2 .6 3.2-.6"
      />
      <g data-part="jot">
        <path d="M8.46 16.99L8.27 19.19" />
        <path d="M7.21 16.2L5.31 17.3" />
        <path d="M7.15 14.72L5.16 13.79" />
      </g>
      <g data-part="orbit">
        <g data-part="level">
          <g data-part="pen">
            <path data-fill="knockout" d="M17.6 3.2a2.05 2.05 0 0 1 2.9 2.9L12.7 14 9 15l1-3.7z" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Edit 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function EditIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="edit-3">
      <path data-part="blot" pathLength="1" d="M4 21.6c2-2 3 1.4 5 0s3-1.6 5 0 3 .6 6-.6" />
      <g data-part="splat">
        <path d="M10.01 20.07L7.65 18.97" />
        <path d="M11.19 18.96L10.23 16.54" />
        <path d="M12.81 18.96L13.77 16.54" />
        <path d="M13.99 20.07L16.35 18.97" />
      </g>
      <g data-part="lift">
        <g data-part="nib">
          <path data-fill="solid" d="M12 21 6.5 12.5 9.5 4.5h5l3 8z" />
          <path data-fill="cutout" d="M12 21v-7.5" />
          <circle data-fill="hole" cx="12" cy="11.5" r="1.6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
