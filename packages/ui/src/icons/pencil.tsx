import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pencil. */
export function PencilIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil">
      <path data-part="first" opacity="0" d="M5.65 15.99 1.98 19.66" />
      <path data-part="second" opacity="0" d="M11.46 18.36 8.18 21.64" />
      <circle data-part="start" opacity="0" fill="currentColor" stroke="none" cx="1.98" cy="19.66" r=".85" />
      <circle data-part="finish" opacity="0" fill="currentColor" stroke="none" cx="8.18" cy="21.64" r=".85" />
      <g data-part="barrel">
        <path
          data-fill="solid"
          d="M5.15 18.85L5.9 13.5Q6.11 12.75 6.76 12.11L12.68 6.19C14.64 4.23 15.74 4.23 17.7 6.19L17.81 6.3C19.77 8.26 19.77 9.36 17.81 11.32L11.89 17.24Q11.25 17.89 10.5 18.1Z"
        />
        <path data-fill="cutout" d="M12.32 7.59L16.41 11.68M7.17 12.85Q8.18 15.82 11.15 16.83" />
      </g>
    </AnimatedIcon>
  );
}
