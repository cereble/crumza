import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Expand. */
export function ExpandIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand">
      <path data-part="heads" data-fill="ink" d="M13.8 4.24H17.46C19.208 4.24 19.76 4.792 19.76 6.54V10.2" />
      <path
        data-part="heads"
        data-mirror=""
        data-fill="ink"
        d="M10.2 19.76H6.54C4.792 19.76 4.24 19.208 4.24 17.46V13.8"
      />
      <path data-part="shafts" data-fill="ink" d="M14.2 9.8L19.16 4.84" />
      <path data-part="shafts" data-mirror="" data-fill="ink" d="M9.8 14.2L4.84 19.16" />
      <path data-part="corners" data-fill="ink" opacity="0" d="M10.2 4.24H6.54C4.792 4.24 4.24 4.792 4.24 6.54V10.2" />
      <path
        data-part="corners"
        data-mirror=""
        data-fill="ink"
        opacity="0"
        d="M13.8 19.76H17.46C19.208 19.76 19.76 19.208 19.76 17.46V13.8"
      />
    </AnimatedIcon>
  );
}

/** Expand vertically. */
export function ExpandIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand-2">
      <g data-part="top">
        <path d="M8.58 6.43L10.58 4.62C11.57 3.72 12.43 3.72 13.42 4.62L15.42 6.43" />
        <path
          data-fill="solid"
          strokeLinecap="butt"
          d="M3 12.05V11.22C3 9.97 3.72 9.48 5.56 9.48H18.44C20.28 9.48 21 9.97 21 11.22V12.05"
        />
        <path data-fill="solid" stroke="none" d="M3.24 10.85H20.76V13.53H3.24Z" />
      </g>
      <g data-part="bottom">
        <path d="M8.58 17.57L10.58 19.38C11.57 20.28 12.43 20.28 13.42 19.38L15.42 17.57" />
        <path
          data-fill="solid"
          strokeLinecap="butt"
          d="M3 11.95V12.78C3 14.03 3.72 14.52 5.56 14.52H18.44C20.28 14.52 21 14.03 21 12.78V11.95"
        />
        <path data-fill="solid" stroke="none" d="M3.24 10.47H20.76V13.15H3.24Z" />
      </g>
      <g data-part="sides">
        <path data-fill="solid" stroke="none" d="M3 11.25H21V12.75H3Z" />
        <path strokeLinecap="butt" d="M3 11.25V12.75M21 11.25V12.75" />
      </g>
      <path data-part="title" opacity="0" data-fill="cutout" d="M7.85 10.48H16.15" />
      <path data-part="detail" opacity="0" data-fill="cutout" d="M7.85 13.52H13.16" />
    </AnimatedIcon>
  );
}

/** Expand window. */
export function ExpandIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand-3">
      <g>
        <path d="M2.25 11.23V17.68C2.25 20.59 3.41 21.75 6.32 21.75H12.77" />
        <path data-fill="solid" stroke="none" d="M2.25 11.23V17.68C2.25 20.59 3.41 21.75 6.32 21.75H12.77V11.23Z" />
      </g>
      <path data-part="guide" d="M11.8 2.25H17.68C20.59 2.25 21.75 3.41 21.75 6.32V12.2" />
      <g data-part="left">
        <path d="M2.25 17.27V10.82C2.25 7.91 3.41 6.75 6.32 6.75H12.77" />
        <path data-fill="solid" stroke="none" d="M2.25 17.27V10.82C2.25 7.91 3.41 6.75 6.32 6.75H12.77V17.27Z" />
      </g>
      <g data-part="right">
        <path d="M17.25 11.23V17.68C17.25 20.59 16.09 21.75 13.18 21.75H6.73" />
        <path data-fill="solid" stroke="none" d="M17.25 11.23V17.68C17.25 20.59 16.09 21.75 13.18 21.75H6.73V11.23Z" />
      </g>
      <g data-part="handle">
        <path d="M17.25 17.27V10.82C17.25 7.91 16.09 6.75 13.18 6.75H6.73" />
        <path data-fill="solid" stroke="none" d="M17.25 17.27V10.82C17.25 7.91 16.09 6.75 13.18 6.75H6.73V17.27Z" />
      </g>
      <path data-part="near" data-fill="cutout" d="M6 14.32V16.17C6 17.54 6.46 18 7.83 18H9.68" />
      <path data-part="far" data-fill="cutout" d="M9.82 10.5H11.67C13.04 10.5 13.5 10.96 13.5 12.33V14.18" />
    </AnimatedIcon>
  );
}
