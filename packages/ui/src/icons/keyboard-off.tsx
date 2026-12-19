import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Keyboard off. */
export function KeyboardOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="keyboard-off">
      <g data-part="letters">
        <path
          data-fill="solid"
          d="M8.22 4.8H6.45C3.25 4.8 2.18 5.87 2.18 9.07V14.93C2.18 18.13 3.25 19.2 6.45 19.2H17.58"
        />
        <path data-fill="cutout" d="M5.19 8.29h0.4v0.24h-0.4ZM5.19 11.8h0.4v0.24h-0.4ZM8.52 11.8h0.4v0.24h-0.4Z" />
        <path data-fill="ink" d="M7.18 3.2L18.62 20.8" />
      </g>
      <path data-part="space" data-fill="cutout" d="M7.24 15.42H10.96" />
      <g data-part="pad">
        <path
          data-fill="solid"
          stroke="none"
          d="M11.72 5.26L12.43 4.8H17.55C20.75 4.8 21.82 5.87 21.82 9.07V13.82C21.82 15.66 21.56 16.75 20.49 17.2L19.78 17.66Z"
        />
        <path d="M12.43 4.8H17.55C20.75 4.8 21.82 5.87 21.82 9.07V13.82C21.82 15.66 21.56 16.75 20.49 17.2" />
        <path data-fill="cutout" d="M18.51 8.29h0.4v0.24h-0.4ZM18.51 11.8h0.4v0.24h-0.4Z" />
      </g>
    </AnimatedIcon>
  );
}
