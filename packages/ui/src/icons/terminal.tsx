import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Terminal, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TerminalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="terminal">
      <g data-part="enter">
        <path d="M21.22 2.42L20.91 0.65" />
        <path d="M22.53 2.77L23.69 1.4" />
        <path d="M23.1 4L24.9 4" />
      </g>
      <g data-part="window">
        <rect data-fill="solid" x="2.5" y="4" width="19" height="16" rx="2.5" />
        <g data-part="prompt">
          <path data-fill="cutout" d="M6.5 9l3 2.75-3 2.75" />
        </g>
        <path data-fill="cutout" data-part="typed" pathLength="1" d="M12 15h5" />
      </g>
    </AnimatedIcon>
  );
}
