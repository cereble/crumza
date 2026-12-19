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

/** Sharpened pencil. */
export function PencilIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil-2">
      <g opacity="0" data-part="first">
        <circle cx="6.51" cy="21.61" r="1.25" fill="currentColor" stroke="none" />
      </g>
      <g opacity="0" data-part="next">
        <circle cx="12" cy="21.61" r="1.25" fill="currentColor" stroke="none" />
      </g>
      <g opacity="0" data-part="last">
        <circle cx="17.49" cy="21.61" r="1.25" fill="currentColor" stroke="none" />
      </g>
      <g data-part="travel">
        <g data-part="press">
          <g data-part="pencil">
            <path
              data-fill="solid"
              d="M11.17 3.67H12.83C15.04 3.67 15.83 4.46 15.83 6.67V13.03C15.83 14.16 15.7 14.66 15.13 15.59L12 20.64L8.87 15.59C8.3 14.66 8.17 14.16 8.17 13.03V6.67C8.17 4.46 8.96 3.67 11.17 3.67Z"
            />
            <path data-fill="cutout" d="M9.02 7.97H14.98M9.26 13.46L11.17 14.21Q12 14.54 12.83 14.21L14.74 13.46" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pencil cup. */
export function PencilIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pencil-3">
      <g data-part="pencil">
        <path
          data-fill="solid"
          d="M6.394 14.768L5.346 7.311Q5.261 6.707 5.51 6.106L6.872 3.148L8.996 5.616Q9.401 6.125 9.486 6.729L10.534 14.186Z"
        />
        <path data-fill="cutout" d="M6.224 7.379Q7.376 6.733 8.661 7.037" />
      </g>
      <g data-part="eraser">
        <path
          data-fill="solid"
          d="M13.436 14.021L15.089 6.245C15.376 4.895 16.048 4.568 17.476 4.871S19.386 5.748 19.099 7.097L17.446 14.874Z"
        />
        <path data-fill="cutout" d="M15.613 7.818L17.98 8.322" />
      </g>
      <g data-part="holder">
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M5.2 11.68Q12 12.38 18.8 11.68Q19.84 11.58 19.68 12.64L18.98 17.28C18.51 20.47 17.46 21.22 14.36 21.22H9.64C6.54 21.22 5.49 20.47 5.02 17.28L4.32 12.64Q4.16 11.58 5.2 11.68Z"
        />
        <path
          stroke="none"
          data-fill="cutout"
          d="M2.49 13.43C2.49 11.84 3.22 11.15 5.11 11.34Q12 12 18.89 11.34C20.78 11.15 21.51 11.84 21.51 13.43"
        />
      </g>
    </AnimatedIcon>
  );
}
