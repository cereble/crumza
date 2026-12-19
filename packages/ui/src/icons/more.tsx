import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** More. */
export function MoreIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more">
      <g data-part="upper-row" opacity="0">
        <path data-fill="ink" d="M10.22 5.12H20.46" />
      </g>
      <g data-part="middle-row" opacity="0">
        <path data-fill="ink" d="M10.22 12H17.84" />
      </g>
      <g data-part="lower-row" opacity="0">
        <path data-fill="ink" d="M10.22 18.88H19.17" />
      </g>
      <g data-part="left">
        <path
          data-fill="solid"
          d="M4.63 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
        />
      </g>
      <g data-part="middle">
        <path
          data-fill="solid"
          d="M12 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
        />
      </g>
      <g data-part="right">
        <g data-part="drop">
          <path
            data-fill="solid"
            d="M19.37 10.26c1.07 0 1.74 .67 1.74 1.74s-.67 1.74-1.74 1.74-1.74-.67-1.74-1.74 .67-1.74 1.74-1.74Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** More in circle. */
export function MoreIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more-2">
      <g data-part="case">
        <path data-fill="solid" d="M2.75 12A9.25 9.25 0 1 1 21.25 12A9.25 9.25 0 1 1 2.75 12Z" />
        <path
          data-part="left-center"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.85 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="left-base"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.85 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="middle-center"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="middle-base"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="right-center"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.15 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="right-base"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.15 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="left"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.28 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="middle"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
        <path
          data-part="right"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.72 10.5c.92 0 1.5 .58 1.5 1.5s-.58 1.5-1.5 1.5-1.5-.58-1.5-1.5 .58-1.5 1.5-1.5Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** More in square. */
export function MoreIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more-3">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1Z"
        />
        <path data-part="upper-rail" opacity="0" data-fill="cutout" d="M6.75 7.25H17.25" />
        <path data-part="middle-rail" opacity="0" data-fill="cutout" d="M6.75 12H17.25" />
        <path data-part="lower-rail" opacity="0" data-fill="cutout" d="M6.75 16.75H17.25" />
        <path
          data-part="left"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M7.18 10.34c1.02 0 1.66 .64 1.66 1.66s-.64 1.66-1.66 1.66-1.66-.64-1.66-1.66 .64-1.66 1.66-1.66Z"
        />
        <path
          data-part="middle"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M12 10.34c1.02 0 1.66 .64 1.66 1.66s-.64 1.66-1.66 1.66-1.66-.64-1.66-1.66 .64-1.66 1.66-1.66Z"
        />
        <path
          data-part="right"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M16.82 10.34c1.02 0 1.66 .64 1.66 1.66s-.64 1.66-1.66 1.66-1.66-.64-1.66-1.66 .64-1.66 1.66-1.66Z"
        />
      </g>
    </AnimatedIcon>
  );
}
