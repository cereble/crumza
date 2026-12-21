import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Side panel. */
export function SidePanelIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="side-panel">
      <g data-part="browser">
        <path
          data-fill="solid"
          d="M6.94 3.22H17.06C20.151 3.22 21.45 4.519 21.45 7.61V16.39C21.45 19.481 20.151 20.78 17.06 20.78H6.94C3.849 20.78 2.55 19.481 2.55 16.39V7.61C2.55 4.519 3.849 3.22 6.94 3.22Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M2.55 9.68H21.45" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M1.54 9.68H2.84M21.16 9.68H22.46" />
        <g data-part="glide">
          <path data-part="tab" data-fill="cutout" d="M5.8 6.54H8.05" />
        </g>
        <g data-part="rail">
          <path data-fill="cutout" strokeLinecap="butt" d="M8.65 9.68V20.78" />
          <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M8.65 20.49V21.84" />
        </g>
        <path data-part="left" data-fill="cutout" d="M5.39 13.14h.32M5.39 17.12h.32" />
        <path data-part="right" data-fill="cutout" opacity="0" d="M18.29 13.14h.32M18.29 17.12h.32" />
      </g>
    </AnimatedIcon>
  );
}
