import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Handcart. */
export function HandcartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="handcart">
      <g data-part="dolly">
        <path d="M3.6 2.95H4.04C5.54 2.95 5.9 3.63 5.9 5.12V13.36C5.9 15.47 6.6 16.2 8.75 16.2H19.84" />
        <circle data-fill="solid" cx="8.58" cy="18.87" r="2.24" />
      </g>
      <g data-part="load">
        <path
          data-fill="solid"
          d="M12.91 6.75H15.7C18.12 6.75 18.73 7.42 18.73 9.97V13.17C18.73 15.57 18.12 16.2 15.7 16.2H12.91C10.49 16.2 9.88 15.57 9.88 13.17V9.97C9.88 7.42 10.49 6.75 12.91 6.75Z"
        />
        <path data-fill="hole" fill="currentColor" stroke="none" d="M13.455 5.9h1.7v3.81a.85.85 0 0 1-1.7 0Z" />
      </g>
    </AnimatedIcon>
  );
}
