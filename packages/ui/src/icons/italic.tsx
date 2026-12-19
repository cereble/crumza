import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Italic. */
export function ItalicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="italic">
      <path data-part="stem" data-fill="ink" d="M14.444 4.48 9.556 19.52" />
      <path data-part="cap" data-fill="ink" d="M10.04 5.18C10.52 4.25 11.11 4 12.46 4H18.64" />
      <path data-part="foot" data-fill="ink" d="M5.36 20H11.54C12.89 20 13.48 19.75 13.96 18.82" />
    </AnimatedIcon>
  );
}
