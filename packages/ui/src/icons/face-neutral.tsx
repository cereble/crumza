import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Face neutral. */
export function FaceNeutralIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="face-neutral">
      <path
        data-part="outline"
        data-fill="solid"
        d="M12 2.7C18.11 2.7 21.3 5.89 21.3 12S18.11 21.3 12 21.3S2.7 18.11 2.7 12S5.89 2.7 12 2.7Z"
      />
      <path
        data-part="left-eye"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M8.55 8.75c.62 0 .85 .49 .85 1.32s-.23 1.32-.85 1.32s-.85-.49-.85-1.32s.23-1.32.85-1.32Z"
      />
      <path
        data-part="right-eye"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M15.45 8.75c.62 0 .85 .49 .85 1.32s-.23 1.32-.85 1.32s-.85-.49-.85-1.32s.23-1.32.85-1.32Z"
      />
      <path data-part="lip" data-fill="cutout" d="M9.32 15.62H14.68" />
      <path data-part="arch" data-fill="cutout" opacity="0" d="M8.77 6.3C9.39 5.84 10.65 5.8 11.53 6.19" />
    </AnimatedIcon>
  );
}
