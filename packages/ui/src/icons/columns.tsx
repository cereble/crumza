import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Columns. */
export function ColumnsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="columns">
      <path
        data-part="left"
        data-fill="solid"
        d="M4.55 4.65C2.58 4.65 1.81 5.65 1.81 7.81V16.19C1.81 18.35 2.58 19.35 4.55 19.35C5.61 19.35 6.03 18.93 6.03 17.79V6.21C6.03 5.07 5.61 4.65 4.55 4.65Z"
      />
      <path
        data-part="middle"
        data-fill="solid"
        d="M11.73 4.65H12.27C13.54 4.65 14.11 5.22 14.11 6.49V17.51C14.11 18.78 13.54 19.35 12.27 19.35H11.73C10.46 19.35 9.89 18.78 9.89 17.51V6.49C9.89 5.22 10.46 4.65 11.73 4.65Z"
      />
      <path
        data-part="right"
        data-fill="solid"
        d="M19.45 4.65C21.42 4.65 22.19 5.65 22.19 7.81V16.19C22.19 18.35 21.42 19.35 19.45 19.35C18.39 19.35 17.97 18.93 17.97 17.79V6.21C17.97 5.07 18.39 4.65 19.45 4.65Z"
      />
    </AnimatedIcon>
  );
}
