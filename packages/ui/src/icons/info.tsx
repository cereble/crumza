import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Info. */
export function InfoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="info">
      <path
        data-part="badge"
        data-fill="solid"
        d="M12 2.55C18.55 2.55 21.45 5.45 21.45 12S18.55 21.45 12 21.45 2.55 18.55 2.55 12 5.45 2.55 12 2.55Z"
      />
      <path
        data-part="stem"
        data-fill="cutout"
        d="M10.42 11.48H10.93C11.83 11.48 12.04 11.79 12.04 12.66V15.04C12.04 16.07 12.37 16.39 13.29 16.39H13.71"
      />
      <circle data-part="dot" data-fill="hole" cx="12" cy="7.35" r="1.25" fill="currentColor" stroke="none" />
    </AnimatedIcon>
  );
}
