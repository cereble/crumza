import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mini player. */
export function MiniPlayerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mini-player">
      <path
        data-part="screen"
        d="M8.15 2.22H15.85C20.65 2.22 22.55 4.24 22.55 8.82V15.18C22.55 19.76 20.65 21.78 15.85 21.78H8.15C3.35 21.78 1.45 19.76 1.45 15.18V8.82C1.45 4.24 3.35 2.22 8.15 2.22Z"
      />
      <g data-part="arrow">
        <path d="M6.61 6.96L9.66 10.01" />
        <path d="M6.65 10.62H8.42C9.84 10.62 10.27 10.19 10.27 8.77V7" />
      </g>
      <path
        data-part="player"
        data-fill="solid"
        d="M14.78 13.02H16.27C18.34 13.02 18.88 13.61 18.88 15.45C18.88 17.29 18.34 17.88 16.27 17.88H14.78C12.71 17.88 12.17 17.29 12.17 15.45C12.17 13.61 12.71 13.02 14.78 13.02Z"
      />
    </AnimatedIcon>
  );
}
