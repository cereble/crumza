import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Piggy bank, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PiggyBankIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="piggy-bank">
      <g data-part="clink">
        <path d="M9.74 5.7L8.82 4.39" />
        <path d="M11 5.3L11 3.7" />
        <path d="M12.26 5.7L13.18 4.39" />
      </g>
      <g data-part="coin">
        <circle data-fill="solid" cx="11" cy="2.8" r="1.7" />
      </g>
      <g data-part="pig">
        <g data-part="tail">
          <path d="M3.5 12.5c-1.3 0-2-.7-2-1.5s.9-1.3 1.6-.8" />
        </g>
        <path data-fill="solid" d="M6.3 16.9v3.6h2.6v-2.7" />
        <path data-fill="solid" d="M15.7 16.9v3.6h-2.6v-2.7" />
        <path
          data-fill="solid"
          d="M3.5 12.5A7.5 5.5 0 0 1 11 7a7.5 5.5 0 0 1 3.2.53L17.3 5.3l-.1 4.1A7.5 5.5 0 0 1 18.2 11h2.4a.9.9 0 0 1 .9.9v1.2a.9.9 0 0 1-.9.9h-2.4A7.5 5.5 0 0 1 11 18a7.5 5.5 0 0 1-7.5-5.5z"
        />
        <path data-fill="cutout" d="M9 9.7h4" />
        <path data-fill="cutout" d="M15.4 11.2h.01" />
      </g>
    </AnimatedIcon>
  );
}
