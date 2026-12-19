import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layout list. */
export function LayoutListIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list">
      <path
        data-part="top-tile"
        data-fill="solid"
        d="M5.15 3.58C6.47 3.58 6.82 3.93 6.82 5.25C6.82 6.57 6.47 6.92 5.15 6.92C3.83 6.92 3.48 6.57 3.48 5.25C3.48 3.93 3.83 3.58 5.15 3.58Z"
      />
      <path data-part="top-line" data-fill="ink" d="M10.84 5.25H20.86" />
      <path
        data-part="middle-tile"
        data-fill="solid"
        d="M5.15 10.33C6.47 10.33 6.82 10.68 6.82 12C6.82 13.32 6.47 13.67 5.15 13.67C3.83 13.67 3.48 13.32 3.48 12C3.48 10.68 3.83 10.33 5.15 10.33Z"
      />
      <path data-part="middle-line" data-fill="ink" d="M10.84 12H20.86" />
      <path
        data-part="bottom-tile"
        data-fill="solid"
        d="M5.15 17.08C6.47 17.08 6.82 17.43 6.82 18.75C6.82 20.07 6.47 20.42 5.15 20.42C3.83 20.42 3.48 20.07 3.48 18.75C3.48 17.43 3.83 17.08 5.15 17.08Z"
      />
      <path data-part="bottom-line" data-fill="ink" d="M10.84 18.75H20.86" />
    </AnimatedIcon>
  );
}

/** Rows. */
export function LayoutListIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list-2">
      <g data-part="rows">
        <path
          data-fill="solid"
          d="M5.89 3.27H18.11C19.5 3.27 19.89 3.66 19.89 5.05C19.89 6.44 19.5 6.83 18.11 6.83H5.89C4.5 6.83 4.11 6.44 4.11 5.05C4.11 3.66 4.5 3.27 5.89 3.27Z"
        />
        <path
          data-fill="solid"
          d="M5.89 10.22H18.11C19.5 10.22 19.89 10.61 19.89 12C19.89 13.39 19.5 13.78 18.11 13.78H5.89C4.5 13.78 4.11 13.39 4.11 12C4.11 10.61 4.5 10.22 5.89 10.22Z"
        />
        <path
          data-fill="solid"
          d="M5.89 17.17H18.11C19.5 17.17 19.89 17.56 19.89 18.95C19.89 20.34 19.5 20.73 18.11 20.73H5.89C4.5 20.73 4.11 20.34 4.11 18.95C4.11 17.56 4.5 17.17 5.89 17.17Z"
        />
      </g>
      <g data-part="tiles" opacity="0">
        <path
          data-part="top-left"
          data-fill="solid"
          d="M5.89 3.27H10.08C11.47 3.27 11.86 3.66 11.86 5.05C11.86 6.44 11.47 6.83 10.08 6.83H5.89C4.5 6.83 4.11 6.44 4.11 5.05C4.11 3.66 4.5 3.27 5.89 3.27Z"
        />
        <path
          data-part="top-right"
          data-fill="solid"
          d="M13.92 3.27H18.11C19.5 3.27 19.89 3.66 19.89 5.05C19.89 6.44 19.5 6.83 18.11 6.83H13.92C12.53 6.83 12.14 6.44 12.14 5.05C12.14 3.66 12.53 3.27 13.92 3.27Z"
        />
        <path
          data-part="middle-left"
          data-fill="solid"
          d="M5.89 10.22H10.08C11.47 10.22 11.86 10.61 11.86 12C11.86 13.39 11.47 13.78 10.08 13.78H5.89C4.5 13.78 4.11 13.39 4.11 12C4.11 10.61 4.5 10.22 5.89 10.22Z"
        />
        <path
          data-part="middle-right"
          data-fill="solid"
          d="M13.92 10.22H18.11C19.5 10.22 19.89 10.61 19.89 12C19.89 13.39 19.5 13.78 18.11 13.78H13.92C12.53 13.78 12.14 13.39 12.14 12C12.14 10.61 12.53 10.22 13.92 10.22Z"
        />
        <path
          data-part="bottom-left"
          data-fill="solid"
          d="M5.89 17.17H10.08C11.47 17.17 11.86 17.56 11.86 18.95C11.86 20.34 11.47 20.73 10.08 20.73H5.89C4.5 20.73 4.11 20.34 4.11 18.95C4.11 17.56 4.5 17.17 5.89 17.17Z"
        />
        <path
          data-part="bottom-right"
          data-fill="solid"
          d="M13.92 17.17H18.11C19.5 17.17 19.89 17.56 19.89 18.95C19.89 20.34 19.5 20.73 18.11 20.73H13.92C12.53 20.73 12.14 20.34 12.14 18.95C12.14 17.56 12.53 17.17 13.92 17.17Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** List card. */
export function LayoutListIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list-3">
      <g data-part="card">
        <path
          data-fill="solid"
          d="M9 2.62H15C19.65 2.62 21.38 4.35 21.38 9V15C21.38 19.65 19.65 21.38 15 21.38H9C4.35 21.38 2.62 19.65 2.62 15V9C2.62 4.35 4.35 2.62 9 2.62Z"
        />
        <g data-part="view">
          <path data-part="bullets" data-fill="cutout" d="M7.41 7.73v.14M7.41 11.93v.14M7.41 16.13v.14" />
          <path data-part="axis" opacity="0" data-fill="cutout" d="M7.41 7.45v9.1" />
          <path data-part="first" data-fill="cutout" d="M11.18 7.8h4.85" />
          <path data-part="middle" data-fill="cutout" d="M11.18 12h6.12" />
          <path data-part="last" data-fill="cutout" d="M11.18 16.2h3.25" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
