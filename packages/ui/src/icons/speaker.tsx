import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Speaker. */
export function SpeakerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="speaker">
      <g data-part="shell">
        <path
          data-fill="solid"
          d="M9.42 2.87H14.58C18.2 2.87 19.42 4.09 19.42 7.71V16.75C19.42 20.37 18.2 21.59 14.58 21.59H9.42C5.8 21.59 4.58 20.37 4.58 16.75V7.71C4.58 4.09 5.8 2.87 9.42 2.87Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="6.44" r="1.26" />
      </g>
      <circle data-part="rim" data-fill="hole" fill="currentColor" stroke="none" cx="12" cy="14.18" r="4.25" />
      <circle data-part="cone" data-fill="surface" stroke="none" cx="12" cy="14.18" r="2.55" />
    </AnimatedIcon>
  );
}
