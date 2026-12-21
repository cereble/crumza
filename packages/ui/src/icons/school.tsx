import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** School. */
export function SchoolIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="school">
      <path d="M6.3 12.81H5.19C2.94 12.81 2.28 13.47 2.28 15.72V18.4C2.28 20.44 2.85 21.01 4.89 21.01H6.3M17.7 21.01H19.11C21.15 21.01 21.72 20.44 21.72 18.4V15.72C21.72 13.47 21.06 12.81 18.81 12.81H17.7" />
      <path
        data-fill="solid"
        d="M6.3 21.01V11.58C6.3 10.02 6.62 9.38 7.92 8.47L10.02 7C11.52 5.95 12.48 5.95 13.98 7L16.08 8.47C17.38 9.38 17.7 10.02 17.7 11.58V21.01"
      />
      <path d="M12 6.32V3.68" />
      <path
        data-part="pennant"
        fill="currentColor"
        stroke="none"
        d="M11.15 3.19C11.15 1.78 11.79 1.21 13.23 1.57L16.95 2.5C18.15 2.8 18.15 3.58 16.95 3.88L13.23 4.81C11.79 5.17 11.15 4.6 11.15 3.19Z"
      />
      <circle data-part="clapper" fill="currentColor" data-fill="hole" stroke="none" cx="12" cy="13.37" r="0.91" />
      <path
        data-part="bell"
        fill="currentColor"
        data-fill="hole"
        stroke="none"
        d="M12 9.02C10.51 9.02 10.21 9.89 10.1 11.1C10.05 11.65 9.91 12 9.55 12.4C9.1 12.9 9.34 13.35 9.95 13.35H14.05C14.66 13.35 14.9 12.9 14.45 12.4C14.09 12 13.95 11.65 13.9 11.1C13.79 9.89 13.49 9.02 12 9.02Z"
      />
      <g data-part="left">
        <path data-fill="hole" stroke="none" d="M10.35 16.95V21.01H13.85V16.95Z" />
        <path data-fill="cutout" d="M10.35 20.64V17.38" />
      </g>
      <g data-part="right">
        <path data-fill="hole" stroke="none" d="M13.65 16.95V21.01H10.15V16.95Z" />
        <path data-fill="cutout" d="M13.65 20.64V17.38" />
      </g>
      <path data-fill="cutout" d="M9.04 16.95H14.96" />
      <path d="M6.3 21.01H17.7" />
    </AnimatedIcon>
  );
}
