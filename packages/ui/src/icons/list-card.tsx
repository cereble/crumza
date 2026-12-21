import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** List card. */
export function ListCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="list-card">
      <g data-part="card">
        <path
          data-fill="solid"
          d="M9 2.62H15C19.65 2.62 21.38 4.35 21.38 9V15C21.38 19.65 19.65 21.38 15 21.38H9C4.35 21.38 2.62 19.65 2.62 15V9C2.62 4.35 4.35 2.62 9 2.62Z"
        />
        <g data-part="view">
          <path data-part="bullets" data-fill="cutout" d="M7.41 7.73v.14M7.41 11.93v.14M7.41 16.13v.14" />
          <path data-part="axis" opacity="0" data-fill="cutout" d="M7.41 7.45v9.1" />
          <path data-part="first" data-fill="cutout" d="M11.18 7.8h4.85" />
          <path data-part="middle" data-fill="cutout" d="M11.18 12h6.12" />
          <path data-part="last" data-fill="cutout" d="M11.18 16.2h3.25" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
