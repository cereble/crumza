import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Battery. */
export function BatteryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery">
      <path
        data-fill="solid"
        d="M5.96 6.45H14.4C17.22 6.45 18.2 7.43 18.2 10.25V13.75C18.2 16.57 17.22 17.55 14.4 17.55H5.96C3.14 17.55 2.16 16.57 2.16 13.75V10.25C2.16 7.43 3.14 6.45 5.96 6.45Z"
      />
      <path d="M21.54 10.31V13.69" />
      <path data-part="minus" data-fill="cutout" d="M6.16 10.31V13.69" />
      <path data-part="stem" data-fill="cutout" d="M10.18 10.31V13.69" />
      <path data-part="crossbar" data-fill="cutout" d="M14.2 10.31V13.69" />
    </AnimatedIcon>
  );
}

/** Vertical battery. */
export function BatteryIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery-2">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M10.25 5.75H13.75C17.1 5.75 18.25 6.9 18.25 10.25V17.25C18.25 20.6 17.1 21.75 13.75 21.75H10.25C6.9 21.75 5.75 20.6 5.75 17.25V10.25C5.75 6.9 6.9 5.75 10.25 5.75Z"
        />
        <path d="M9.75 2.25h4.5" />
      </g>
      <path data-fill="cutout" d="M9.4 13.75h5.2" />
      <g data-part="upper">
        <path data-fill="cutout" d="M9.4 9.75h5.2" />
      </g>
      <g data-part="lower">
        <path data-fill="cutout" d="M14.6 17.75h-5.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Battery charging. */
export function BatteryIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery-3">
      <path
        data-fill="solid"
        d="M5.96 6.45H14.4C17.22 6.45 18.2 7.43 18.2 10.25V13.75C18.2 16.57 17.22 17.55 14.4 17.55H5.96C3.14 17.55 2.16 16.57 2.16 13.75V10.25C2.16 7.43 3.14 6.45 5.96 6.45Z"
      />
      <path d="M21.54 10.31V13.69" />
      <path data-part="bolt" data-fill="cutout" d="M10.94 9.46L8.38 12.16L11.98 11.84L9.42 14.54" />
      <path data-part="first" data-fill="cutout" opacity="0" d="M5.3 10.31V13.69" />
      <path data-part="second" data-fill="cutout" opacity="0" d="M8.44 10.31V13.69" />
    </AnimatedIcon>
  );
}
