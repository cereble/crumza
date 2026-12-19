import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Keyboard. */
export function KeyboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="keyboard">
      <path
        data-fill="solid"
        d="M6.3 4.52H17.7C20.83 4.52 21.9 5.59 21.9 8.72V15.28C21.9 18.41 20.83 19.48 17.7 19.48H6.3C3.17 19.48 2.1 18.41 2.1 15.28V8.72C2.1 5.59 3.17 4.52 6.3 4.52Z"
      />
      <path data-part="outer" data-fill="cutout" d="M5.25 8.12h0.54v0.34h-0.54ZM18.21 8.12h0.54v0.34h-0.54Z" />
      <path data-part="home" data-fill="cutout" d="M7.51 11.75h0.54v0.34h-0.54ZM15.95 11.75h0.54v0.34h-0.54Z" />
      <path data-part="inner" data-fill="cutout" d="M9.57 8.12h0.54v0.34h-0.54ZM13.89 8.12h0.54v0.34h-0.54Z" />
      <path data-part="center" data-fill="cutout" d="M11.73 11.75h0.54v0.34h-0.54Z" />
      <path data-part="bar" data-fill="cutout" d="M7.99 15.62H16.01" />
    </AnimatedIcon>
  );
}
