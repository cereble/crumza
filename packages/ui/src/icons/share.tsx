import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Share. */
export function ShareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share">
      <path
        data-part="upper-link"
        data-fill="solid"
        d="M8.36 10.63L15.58 6.92M15.52 5.55c0 -1.7 1.04 -2.74 2.74 -2.74s2.74 1.04 2.74 2.74 -1.04 2.74 -2.74 2.74 -2.74 -1.04 -2.74 -2.74Z"
      />
      <path
        data-part="lower-link"
        data-fill="solid"
        d="M8.36 13.37L15.58 17.08M15.52 18.45c0 -1.7 1.04 -2.74 2.74 -2.74s2.74 1.04 2.74 2.74 -1.04 2.74 -2.74 2.74 -2.74 -1.04 -2.74 -2.74Z"
      />
      <path
        data-part="hub"
        data-fill="solid"
        d="M2.94 12c0 -1.7 1.04 -2.74 2.74 -2.74s2.74 1.04 2.74 2.74 -1.04 2.74 -2.74 2.74 -2.74 -1.04 -2.74 -2.74Z"
      />
    </AnimatedIcon>
  );
}

/** Share tray. */
export function ShareIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share-2">
      <g data-part="pocket">
        <path
          data-fill="solid"
          stroke="none"
          d="M6.92 10.69C5.43 10.69 4.63 11.84 4.63 14.74V15.76C4.63 20.28 5.1 21.25 9.63 21.25H14.37C18.9 21.25 19.37 20.28 19.37 15.76V14.74C19.37 11.84 18.57 10.69 17.08 10.69H16.23C16.23 15.41 15.66 18.14 12 18.14C8.34 18.14 7.77 15.41 7.77 10.69Z"
        />
        <path d="M6.92 10.69C5.43 10.69 4.63 11.84 4.63 14.74V15.76C4.63 20.28 5.1 21.25 9.63 21.25H14.37C18.9 21.25 19.37 20.28 19.37 15.76V14.74C19.37 11.84 18.57 10.69 17.08 10.69" />
      </g>
      <path
        data-part="pointer"
        data-fill="ink"
        d="M12 3.26V14.18M8.5 6.15C9.48 5.14 10.29 4.34 11.09 3.62Q12 2.8 12.91 3.62C13.71 4.34 14.52 5.14 15.5 6.15"
      />
    </AnimatedIcon>
  );
}

/** Send link. */
export function ShareIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share-3">
      <path
        data-part="shell"
        data-fill="ink"
        d="M10.26 6.25H7.83C3.77 6.25 2.75 7.27 2.75 11.33V16.17C2.75 20.23 3.77 21.25 7.83 21.25H12.67C16.73 21.25 17.75 20.23 17.75 16.17V13.74"
      />
      <path data-part="lid" data-fill="ink" d="M13.55 2.75H16.17C20.23 2.75 21.25 3.77 21.25 7.83V10.45" />
      <path data-part="extension" data-fill="ink" d="M16.14 7.86L20.1 3.9" />
      <path data-part="arm" data-fill="ink" d="M12.61 11.39L16.57 7.43" />
      <path data-part="heel" data-fill="ink" d="M12.61 11.39L10.53 13.47" />
    </AnimatedIcon>
  );
}
