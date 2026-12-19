import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Calendar minus. */
export function CalendarMinusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="calendar-minus">
      <g data-part="sheet">
        <path
          data-fill="solid"
          d="M3.15 10.17C3.15 6.13 4.34 4.94 8.38 4.94H15.62C19.66 4.94 20.85 6.13 20.85 10.17V15.64C20.85 19.73 19.67 20.91 15.58 20.91H8.42C4.33 20.91 3.15 19.73 3.15 15.64Z"
        />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.9 3.81v2.2a1.91 1.91 0 0 0 3.82 0V3.81ZM14.28 3.81v2.2a1.91 1.91 0 0 0 3.82 0V3.81Z"
        />
        <path d="M7.81 3.01V6.01" />
        <path d="M16.19 3.01V6.01" />
        <path data-fill="cutout" d="M4.18 9.6H19.82" />
      </g>
      <circle
        data-part="first"
        opacity="0"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        cx="9.22"
        cy="15.25"
        r="0.99"
      />
      <circle
        data-part="middle"
        opacity="0"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        cx="12"
        cy="15.25"
        r="0.99"
      />
      <circle
        data-part="last"
        opacity="0"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        cx="14.78"
        cy="15.25"
        r="0.99"
      />
      <path
        data-part="bar"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M9.22 14.17H14.78a1.08 1.08 0 1 1 0 2.16H9.22a1.08 1.08 0 1 1 0-2.16Z"
      />
    </AnimatedIcon>
  );
}
