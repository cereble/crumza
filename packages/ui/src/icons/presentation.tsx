import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Presentation. */
export function PresentationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation">
      <path data-part="post" data-fill="ink" d="M12 6V16.25" />
      <path data-part="left" data-fill="ink" d="M12 16.25L7.75 21.37" />
      <path data-part="right" data-fill="ink" d="M12 16.25L16.25 21.37" />
      <g data-part="canvas">
        <path
          data-fill="surface"
          d="M3.91 2.75V11.21C3.91 14.22 4.95 15.26 8.12 15.26H15.88C19.05 15.26 20.09 14.22 20.09 11.21V2.75"
        />
        <path
          data-fill="cutout"
          d="M7.27 11.52L9.54 9.25C10.21 8.58 10.6 8.58 11.27 9.25L12.16 10.14C12.81 10.79 13.25 10.79 13.9 10.14L16.73 7.31"
        />
      </g>
      <path data-fill="surface" stroke="none" d="M5 3H19V5.28H5Z" />
      <path data-fill="paper" stroke="none" d="M1 0H23V3.1H1Z" />
      <path d="M2.39 3.1H21.61" />
    </AnimatedIcon>
  );
}

/** Easel. */
export function PresentationIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation-2">
      <path data-fill="ink" d="M8.36 14.01L5.3 21.45M15.64 14.01L18.7 21.45M12 14V19.19" />
      <g data-part="slide">
        <path
          data-fill="surface"
          d="M6.93 2.56H17.07C19.98 2.56 21.01 3.59 21.01 6.5V11.56C21.01 14.47 19.98 15.5 17.07 15.5H6.93C4.02 15.5 2.99 14.47 2.99 11.56V6.5C2.99 3.59 4.02 2.56 6.93 2.56Z"
        />
        <g data-part="short">
          <path data-fill="cutout" d="M8.63 11.83V9.89" />
        </g>
        <g data-part="middle">
          <path data-fill="cutout" d="M12 11.83V8.09" />
        </g>
        <g data-part="long">
          <path data-fill="cutout" d="M15.37 11.83V6.17" />
        </g>
        <g data-part="first" opacity="0">
          <path data-fill="cutout" d="M7.11 5.63h.14" />
        </g>
        <g data-part="second" opacity="0">
          <path data-fill="cutout" d="M7.11 9h.14" />
        </g>
        <g data-part="third" opacity="0">
          <path data-fill="cutout" d="M7.11 12.37h.14" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Presenter. */
export function PresentationIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="presentation-3">
      <path data-fill="ink" d="M8 8.35V20.96M5.05 20.96H10.95" />
      <g data-part="board">
        <path
          data-fill="surface"
          d="M5.86 3.94H10.14C12.63 3.94 13.44 4.75 13.44 7.24V9.46C13.44 11.95 12.63 12.76 10.14 12.76H5.86C3.37 12.76 2.56 11.95 2.56 9.46V7.24C2.56 4.75 3.37 3.94 5.86 3.94Z"
        />
        <path data-fill="cutout" d="M5.46 6.85H8.1M5.46 9.85H10.54" />
      </g>
      <path data-part="gesture" d="M15.81 17.31C14.29 17.54 13.34 17.05 12.75 16.18" />
      <path
        data-fill="solid"
        d="M15.73 19.31C15.73 16.96 16.77 16.01 18.79 16.01C20.81 16.01 21.85 16.96 21.85 19.31C21.85 20.64 21.56 20.96 20.32 20.96H17.26C16.02 20.96 15.73 20.64 15.73 19.31Z"
      />
      <circle data-part="speaker" data-fill="solid" cx="19" cy="10.32" r="2.25" />
    </AnimatedIcon>
  );
}
