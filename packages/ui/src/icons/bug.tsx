import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bug. */
export function BugIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bug">
      <path data-part="left-front" data-fill="ink" d="M7.51 10.03C5.55 9.68 4.32 9.04 3.95 7.65" />
      <path data-part="right-front" data-fill="ink" d="M16.49 10.03C18.45 9.68 19.68 9.04 20.05 7.65" />
      <path data-part="left-middle" data-fill="ink" d="M7 14.15H3.15" />
      <path data-part="right-middle" data-fill="ink" d="M17 14.15H20.85" />
      <path data-part="left-back" data-fill="ink" d="M7.51 18.27C5.55 18.62 4.32 19.13 3.72 20.15" />
      <path data-part="right-back" data-fill="ink" d="M16.49 18.27C18.45 18.62 19.68 19.13 20.28 20.15" />
      <g data-part="shell">
        <path data-fill="ink" d="M10.02 5.915 8.2 3.65M13.98 5.915 15.8 3.65" />
        <path
          data-fill="solid"
          d="M9.12 8.75C9.12 3.71 14.88 3.71 14.88 8.75C15.61 8.84 16.2 9.38 16.49 10.03C16.93 11.02 17 12.8 17 14.15C17 15.82 16.95 17.16 16.49 18.27C15.86 19.79 14.46 20.5 12 20.5C9.54 20.5 8.14 19.79 7.51 18.27C7.05 17.16 7 15.82 7 14.15C7 12.8 7.07 11.02 7.51 10.03C7.8 9.38 8.39 8.84 9.12 8.75Z"
        />
        <path d="M9.12 8.75H10.15M13.85 8.75H14.88M12 18.85V20.5" />
        <path data-fill="cutout" d="M10.15 8.75H13.85M12 13.15V18.85" />
      </g>
    </AnimatedIcon>
  );
}
