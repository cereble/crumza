import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minimize. */
export function MinimizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize">
      <path data-part="top-left" data-fill="ink" d="M3.2 8.68H4.96C7.787 8.68 8.68 7.787 8.68 4.96V3.2" />
      <path data-part="top-right" data-fill="ink" d="M20.8 8.68H19.04C16.213 8.68 15.32 7.787 15.32 4.96V3.2" />
      <path data-part="bottom-left" data-fill="ink" d="M3.2 15.32H4.96C7.787 15.32 8.68 16.213 8.68 19.04V20.8" />
      <path data-part="bottom-right" data-fill="ink" d="M20.8 15.32H19.04C16.213 15.32 15.32 16.213 15.32 19.04V20.8" />
      <path data-part="dash" opacity="0" d="M10.5 12H13.5" />
    </AnimatedIcon>
  );
}

/** Small window. */
export function MinimizeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize-2">
      <path
        data-part="top"
        data-fill="solid"
        strokeLinecap="butt"
        d="M2.5 8.37V7C2.5 4.44 3.7 3.5 7.24 3.5H16.76C20.3 3.5 21.5 4.44 21.5 7V8.37"
      />
      <g data-part="sides">
        <path data-fill="solid" stroke="none" d="M2.5 7H21.5V17H2.5Z" />
        <path strokeLinecap="butt" d="M2.5 7V17M21.5 7V17" />
      </g>
      <path
        data-fill="solid"
        strokeLinecap="butt"
        d="M2.5 15.63V17C2.5 19.56 3.7 20.5 7.24 20.5H16.76C20.3 20.5 21.5 19.56 21.5 17V15.63"
      />
      <path data-part="left" data-fill="cutout" d="M7.79 12.75H12" />
      <path data-part="right" data-fill="cutout" d="M12 12.75H16.21" />
    </AnimatedIcon>
  );
}

/** Picture in picture. */
export function MinimizeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize-3">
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
