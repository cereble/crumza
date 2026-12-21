import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calculator. */
export function CalculatorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calculator">
      <g data-part="pad">
        <path
          data-fill="solid"
          d="M7.87 2.74H16.13C19.385 2.74 20.47 3.825 20.47 7.08V16.92C20.47 20.175 19.385 21.26 16.13 21.26H7.87C4.615 21.26 3.53 20.175 3.53 16.92V7.08C3.53 3.825 4.615 2.74 7.87 2.74Z"
        />
        <rect fill="currentColor" data-fill="hole" stroke="none" x="11" y="12.34" width="2" height="2" rx="0.78" />
        <rect fill="currentColor" data-fill="hole" stroke="none" x="6.55" y="16.42" width="2" height="2" rx="0.78" />
        <rect fill="currentColor" data-fill="hole" stroke="none" x="15.45" y="16.42" width="2" height="2" rx="0.78" />
      </g>
      <path data-part="display" data-fill="cutout" d="M7.54 7.72H16.46" />
      <path data-part="first" data-fill="cutout" opacity="0" d="M6.69 6.83L7.81 5.77V9.71" />
      <path data-part="plus" data-fill="cutout" opacity="0" d="M10.62 7.83H13.32M11.97 6.48V9.18" />
      <path data-part="second" data-fill="cutout" opacity="0" d="M16.09 6.83L17.21 5.77V9.71" />
      <path
        data-part="total"
        data-fill="cutout"
        opacity="0"
        d="M9.94 6.88C10.6 5.16 13.93 5.17 14.07 6.7C14.21 8.23 11.49 8.28 9.76 10.13H14.25"
      />
      <rect
        data-part="number"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        x="6.55"
        y="12.34"
        width="2"
        height="2"
        rx="0.78"
      />
      <rect
        data-part="add"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        x="15.45"
        y="12.34"
        width="2"
        height="2"
        rx="0.78"
      />
      <rect
        data-part="equals"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        x="11"
        y="16.42"
        width="2"
        height="2"
        rx="0.78"
      />
    </AnimatedIcon>
  );
}
