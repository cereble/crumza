import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Navigation rail. */
export function NavigationRailIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation-rail">
      <g data-part="dock">
        <path
          data-fill="solid"
          d="M11.09 3.25H7.85C4.61 3.25 3.25 4.61 3.25 7.85V16.15C3.25 19.39 4.61 20.75 7.85 20.75H11.09Q12.98 20.75 12.98 18.86V5.14Q12.98 3.25 11.09 3.25Z"
        />
        <path d="M12.98 5.14Q12.98 3.25 14.87 3.25H16.15C19.39 3.25 20.75 4.61 20.75 7.85V16.15C20.75 19.39 19.39 20.75 16.15 20.75H14.87Q12.98 20.75 12.98 18.86" />
        <path strokeLinecap="butt" d="M10.97 3.25H14.99M10.97 20.75H14.99" />
        <circle data-part="profile" data-fill="hole" cx="8.09" cy="8.02" r="1.78" />
        <path data-part="menu" data-fill="cutout" d="M6.82 13.69h2.54M7.12 16.97h1.94" />
      </g>
    </AnimatedIcon>
  );
}
