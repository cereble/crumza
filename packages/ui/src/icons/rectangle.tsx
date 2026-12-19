import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rectangle. */
export function RectangleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rectangle">
      <rect data-part="inset" data-fill="solid" stroke="none" x="2.75" y="5.5" width="18.5" height="13" rx="2.85" />
      <path data-part="nw" strokeLinecap="butt" d="M6.5 5.5H6.1C3.554 5.5 2.75 6.304 2.75 8.85V9.25" />
      <path data-part="ne" strokeLinecap="butt" d="M17.5 5.5H17.9C20.446 5.5 21.25 6.304 21.25 8.85V9.25" />
      <path data-part="sw" strokeLinecap="butt" d="M6.5 18.5H6.1C3.554 18.5 2.75 17.696 2.75 15.15V14.75" />
      <path data-part="se" strokeLinecap="butt" d="M17.5 18.5H17.9C20.446 18.5 21.25 17.696 21.25 15.15V14.75" />
      <path data-part="upper" strokeLinecap="butt" d="M6.2 5.5H17.8" />
      <path data-part="lower" strokeLinecap="butt" d="M6.2 18.5H17.8" />
      <path data-part="left" strokeLinecap="butt" d="M2.75 8.95V15.05" />
      <path data-part="right" strokeLinecap="butt" d="M21.25 8.95V15.05" />
    </AnimatedIcon>
  );
}
