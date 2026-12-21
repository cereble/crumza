import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Small window. */
export function SmallWindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="small-window">
      <path
        data-part="top"
        data-fill="solid"
        strokeLinecap="butt"
        d="M2.5 8.37V7C2.5 4.44 3.7 3.5 7.24 3.5H16.76C20.3 3.5 21.5 4.44 21.5 7V8.37"
      />
      <g data-part="sides">
        <path data-fill="solid" stroke="none" d="M2.5 7H21.5V17H2.5Z" />
        <path strokeLinecap="butt" d="M2.5 7V17M21.5 7V17" />
      </g>
      <path
        data-fill="solid"
        strokeLinecap="butt"
        d="M2.5 15.63V17C2.5 19.56 3.7 20.5 7.24 20.5H16.76C20.3 20.5 21.5 19.56 21.5 17V15.63"
      />
      <path data-part="left" data-fill="cutout" d="M7.79 12.75H12" />
      <path data-part="right" data-fill="cutout" d="M12 12.75H16.21" />
    </AnimatedIcon>
  );
}
