import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Expand vertically. */
export function ExpandVerticallyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="expand-vertically">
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
