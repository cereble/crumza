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

/** Arithmetic. */
export function CalculatorIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calculator-2">
      <path
        data-part="tile"
        data-fill="solid"
        d="M8.4 2.75H15.6C19.815 2.75 21.25 4.185 21.25 8.4V15.6C21.25 19.815 19.815 21.25 15.6 21.25H8.4C4.185 21.25 2.75 19.815 2.75 15.6V8.4C2.75 4.185 4.185 2.75 8.4 2.75Z"
      />
      <path data-part="plus" data-fill="cutout" d="M5.88 8.15h4.24M8 6.03v4.24" />
      <path data-part="times" data-fill="cutout" d="M6.501 14.351l2.998 2.998M6.501 17.349l2.998 -2.998" />
      <path data-part="bars" data-fill="cutout" d="M13.88 8.15h4.24M13.88 17.5h4.24" />
      <path data-part="slider" data-fill="cutout" d="M13.88 14.2h4.24" />
    </AnimatedIcon>
  );
}

/** Abacus. */
export function CalculatorIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calculator-3">
      <g data-part="frame">
        <path data-fill="ink" d="M2.32 2.46V21.54M21.68 2.46V21.54" />
        <path d="M2.32 5.4H21.68M2.32 12H21.68M2.32 18.6H21.68" />
        <g data-part="upper-left">
          <path
            data-fill="surface"
            d="M7.38 3.56c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
        <g data-part="upper-right">
          <path
            data-fill="surface"
            d="M13.84 3.56c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
        <g data-part="center">
          <path
            data-fill="surface"
            d="M12 10.04c1.39 0 1.98 .53 1.98 1.96S13.39 13.96 12 13.96 10.02 13.43 10.02 12 10.61 10.04 12 10.04Z"
          />
        </g>
        <g data-part="lower-left">
          <path
            data-fill="surface"
            d="M10.16 16.76c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
        <g data-part="lower-right">
          <path
            data-fill="surface"
            d="M16.62 16.76c1.21 0 1.73 .47 1.73 1.84s-.52 1.84-1.73 1.84-1.73-.47-1.73-1.84 .52-1.84 1.73-1.84Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
