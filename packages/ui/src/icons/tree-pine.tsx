import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tree pine. */
export function TreePineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine">
      <g data-part="pine">
        <path data-fill="ink" d="M12 19.08V21.52" />
        <path
          data-fill="solid"
          d="M12 2.69C12.94 2.69 13.53 3.42 14.57 4.83L16.41 7.31C17.47 8.74 17.13 9.41 15.43 9.41H15.36L17.55 12.13C18.66 13.31 18.34 14.04 16.7 14.04H16.28L18.77 16.59C20.15 17.86 19.7 18.67 17.72 18.67H6.28C4.3 18.67 3.85 17.86 5.23 16.59L7.72 14.04H7.3C5.66 14.04 5.34 13.31 6.45 12.13L8.64 9.41H8.57C6.87 9.41 6.53 8.74 7.59 7.31L9.43 4.83C10.47 3.42 11.06 2.69 12 2.69Z"
        />
        <path data-part="stem" data-fill="cutout" pathLength="1" d="M12 15.77V8.97" />
        <g data-part="fork">
          <path data-fill="cutout" pathLength="1" d="M12 12.68Q10.88 12.29 10.26 11.48" />
          <path data-fill="cutout" pathLength="1" d="M12 14.21Q13.18 13.84 14.13 12.37" />
        </g>
      </g>
      <g data-part="flight" opacity="0">
        <path d="M18.61 7.09v.5" />
        <path data-part="left" pathLength="1" d="M18.61 7.12Q17.86 5.17 16.14 5.16" />
        <path data-part="right" pathLength="1" d="M18.61 7.12Q19.36 5.17 21.08 5.16" />
      </g>
    </AnimatedIcon>
  );
}

/** Forest. */
export function TreePineIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine-2">
      <path
        data-part="long-shadow"
        pathLength="1"
        strokeDasharray=".78 1"
        strokeDashoffset="-.1"
        d="M2.14 20.84H13.38"
      />
      <path
        data-part="short-shadow"
        pathLength="1"
        strokeDasharray=".71 1"
        strokeDashoffset="-.23"
        d="M13.93 20.84H21.92"
      />
      <g data-part="tall">
        <path d="M7.59 17.17V20.5" />
        <path
          data-fill="solid"
          d="M7.59 3.16C8.18 3.16 8.52 3.51 9.17 4.78L11.17 8.69C11.82 9.96 11.44 10.5 10.13 10.5H9.8L11.89 14.4C12.86 16.21 12.43 16.93 10.61 16.93H4.57C2.75 16.93 2.32 16.21 3.29 14.4L5.38 10.5H5.05C3.74 10.5 3.36 9.96 4.01 8.69L6.01 4.78C6.66 3.51 7 3.16 7.59 3.16Z"
        />
      </g>
      <g data-part="small">
        <path d="M18.43 17.17V20.5" />
        <path
          data-fill="solid"
          d="M18.43 9.63C18.87 9.63 19.18 9.84 19.67 10.55L20.76 12.14C21.28 12.9 21.06 13.26 20.2 13.26H19.97L21.12 15.12C21.82 16.25 21.49 16.93 20.29 16.93H16.57C15.37 16.93 15.04 16.25 15.74 15.12L16.89 13.26H16.66C15.8 13.26 15.58 12.9 16.1 12.14L17.19 10.55C17.68 9.84 17.99 9.63 18.43 9.63Z"
        />
      </g>
      <circle data-part="sun" data-fill="solid" pathLength="1" opacity="0" cx="18.14" cy="4.71" r="2.08" />
    </AnimatedIcon>
  );
}

/** Holiday tree. */
export function TreePineIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tree-pine-3">
      <g data-part="pine">
        <path d="M12 19.37V21.88" />
        <path
          data-fill="solid"
          d="M12 8.64C12.91 8.64 13.48 9.16 14.69 10.17L17.21 12.27C18.94 13.71 18.32 14.25 16.47 14.25H16.21L18.64 16.79C20.32 18.34 19.76 19.37 17.4 19.37H6.6C4.24 19.37 3.68 18.34 5.36 16.79L7.79 14.25H7.53C5.68 14.25 5.06 13.71 6.79 12.27L9.31 10.17C10.52 9.16 11.09 8.64 12 8.64Z"
        />
        <path
          data-part="lights"
          pathLength="1"
          data-fill="cutout"
          strokeDasharray=".002 .3313333"
          strokeDashoffset=".001"
          d="M12 12.33Q13.61 14.54 14.44 16.56Q12 16.99 9.56 16.56Q10.39 14.54 12 12.33Z"
        />
        <path
          data-part="star"
          data-fill="always"
          d="M12 2.25C12.33 3.39 12.89 3.85 14.09 4.08C12.89 4.31 12.33 4.77 12 5.91C11.67 4.77 11.11 4.31 9.91 4.08C11.11 3.85 11.67 3.39 12 2.25Z"
        />
      </g>
      <path
        data-part="right"
        opacity="0"
        data-fill="always"
        d="M19.32 4.91q.1 1.3 1.51 1.45q-1.41 .15-1.51 1.45q-.1-1.3-1.51-1.45q1.41-.15 1.51-1.45Z"
      />
      <path
        data-part="left"
        opacity="0"
        data-fill="always"
        d="M4.68 4.91q.1 1.3 1.51 1.45q-1.41 .15-1.51 1.45q-.1-1.3-1.51-1.45q1.41-.15 1.51-1.45Z"
      />
    </AnimatedIcon>
  );
}
