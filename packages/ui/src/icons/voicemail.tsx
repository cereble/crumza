import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Voicemail. */
export function VoicemailIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="voicemail">
      <g data-part="reels">
        <path d="M6.41 15.99H17.59" />
        <path
          data-fill="solid"
          d="M6.41 15.99C4.056 15.99 2.42 14.354 2.42 12S4.056 8.01 6.41 8.01S10.4 9.646 10.4 12S8.764 15.99 6.41 15.99ZM17.59 15.99C15.236 15.99 13.6 14.354 13.6 12S15.236 8.01 17.59 8.01S21.58 9.646 21.58 12S19.944 15.99 17.59 15.99Z"
        />
      </g>
      <path data-part="feed" data-fill="cutout" d="M5.66 12.75L7.16 11.25" />
      <path data-part="take" data-fill="cutout" d="M16.84 12.75L18.34 11.25" />
      <path data-part="lead" opacity="0" d="M8.64 4.38V7.2M5.28 5.38V6.14" />
      <path data-part="voice" opacity="0" d="M12 3.25V8.07" />
      <path data-part="echo" opacity="0" d="M15.36 4.38V7.2M18.72 5.38V6.14" />
    </AnimatedIcon>
  );
}
