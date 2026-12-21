import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Smile. */
export function SmileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="smile">
      <path
        data-part="face"
        data-fill="solid"
        d="M12 2.9C18.24 2.9 21.1 5.76 21.1 12S18.24 21.1 12 21.1S2.9 18.24 2.9 12S5.76 2.9 12 2.9Z"
      />
      <path data-part="eye" data-fill="cutout" d="M8.5 8.76v1.66" />
      <path data-part="wink" data-fill="cutout" d="M15.5 8.76v1.66" />
      <path data-part="lid" opacity="0" data-fill="cutout" d="M15.5 8.76v1.66" />
      <path data-part="mouth" data-fill="cutout" d="M8.541 15.582A4.98 4.98 0 0 0 13.456 16.762" />
      <path data-part="cheek" data-fill="cutout" d="M10.544 16.762A4.98 4.98 0 0 0 15.459 15.582" />
    </AnimatedIcon>
  );
}
