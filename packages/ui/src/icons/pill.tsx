import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pill. */
export function PillIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pill">
      <path
        data-part="base"
        data-fill="solid"
        d="M12.99 15.22C13.67 15.9 13.67 16.76 12.99 17.44L11.82 18.61C9.77 20.66 7.2 20.72 5.24 18.76C3.28 16.8 3.34 14.23 5.39 12.18L6.56 11.01C7.24 10.33 8.1 10.33 8.78 11.01Z"
      />
      <g data-part="cap">
        <path
          data-fill="solid"
          d="M11.01 8.78C10.33 8.1 10.33 7.24 11.01 6.56L12.18 5.39C14.23 3.34 16.8 3.28 18.76 5.24C20.72 7.2 20.66 9.77 18.61 11.82L17.44 12.99C16.76 13.67 15.9 13.67 15.22 12.99Z"
        />
        <path data-fill="cutout" d="M14.54 7.47C15.21 6.88 16.02 6.97 16.78 7.67" />
      </g>
      <circle data-part="first" data-fill="always" stroke="none" opacity="0" cx="10.54" cy="10.54" r="1.34" />
      <circle data-part="second" data-fill="always" stroke="none" opacity="0" cx="13.46" cy="13.46" r="1.34" />
    </AnimatedIcon>
  );
}
