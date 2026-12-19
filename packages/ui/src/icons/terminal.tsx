import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Terminal. */
export function TerminalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="terminal">
      <g data-part="window">
        <path
          data-fill="solid"
          d="M8.15 4.1H15.85C20.04 4.1 21.65 5.68 21.65 9.9V14.1C21.65 18.32 20.04 19.9 15.85 19.9H8.15C3.96 19.9 2.35 18.32 2.35 14.1V9.9C2.35 5.68 3.96 4.1 8.15 4.1Z"
        />
        <g data-part="prompt">
          <path data-fill="cutout" d="M6.9 9.3L9.14 11.22C9.85 11.83 9.85 12.17 9.14 12.78L6.9 14.7" />
        </g>
        <g data-part="cursor">
          <path data-fill="cutout" d="M12.92 14.88H17.38" />
          <g data-part="slash" opacity="0">
            <path data-fill="cutout" d="M13.24 14.88H16.98" />
          </g>
        </g>
        <g data-part="bracket" opacity="0">
          <path data-fill="cutout" d="M15.41 9.3L17.65 11.22C18.36 11.83 18.36 12.17 17.65 12.78L15.41 14.7" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
