import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plus. */
export function PlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus">
      <g data-part="operator">
        <path data-part="core" opacity="0" data-fill="ink" d="M7.6 12H16.4M12 7.6V16.4" />
        <path data-part="left" data-fill="ink" d="M12 12H4" />
        <path data-part="right" data-fill="ink" d="M12 12H20" />
        <path data-part="upper" data-fill="ink" d="M12 12V4" />
        <path data-part="lower" data-fill="ink" d="M12 12V20" />
      </g>
      <g data-part="one" opacity="0">
        <path data-fill="ink" d="M14.81 8.15C15.84 7.51 16.66 6.84 17.43 6.12C17.98 5.6 18.36 5.77 18.36 6.53V18.1" />
        <path data-fill="ink" d="M15.68 18.1H21.04" />
      </g>
    </AnimatedIcon>
  );
}

/** Add in circle. */
export function PlusIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus-2">
      <g data-part="button">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="pair">
          <g data-part="left">
            <path data-fill="cutout" d="M12 12H7.6" />
            <path data-fill="cutout" data-part="upper" d="M12 12V7.6" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M12 12h4.4" />
            <path data-fill="cutout" data-part="lower" d="M12 12v4.4" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Add in square. */
export function PlusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plus-3">
      <g data-part="board">
        <path
          data-fill="solid"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1Z"
        />
        <g data-part="rows">
          <path data-fill="cutout" data-part="first" d="M7.6 12h8.8" />
          <path data-fill="cutout" data-part="second" d="M12 7.6v8.8" />
          <g data-part="points" opacity="0">
            <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="10.05" r="1" />
            <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="13.95" r="1" />
          </g>
        </g>
        <g data-part="addition" opacity="0">
          <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="15.9" r="1" />
          <g data-part="writing" opacity="0">
            <path data-fill="cutout" d="M9.2 15.9h4.4" />
            <path data-fill="cutout" data-part="tail" d="M13.6 15.9H18" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
