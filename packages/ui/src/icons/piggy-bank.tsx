import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Piggy bank. */
export function PiggyBankIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="piggy-bank">
      <circle data-part="coin" data-fill="solid" cx="13.5" cy="4.35" r="1.96" />
      <path data-part="tail" d="M18.78 13.25C20.85 13.25 21.65 11.9 21.03 10.29" />
      <g data-part="pig">
        <path data-fill="paper" stroke="none" d="M9.45 7.45H13.4C16.1 7.45 17.79 8.17 18.59 10.22L16.85 11.3H9.45Z" />
        <path
          data-fill="surface"
          d="M5.13 11.93C5.35 9.67 6.41 8.02 8.23 7.18C8.82 6.9 9.14 7 9.39 7.67L10 9.27H13.4C17.15 9.27 18.97 10.98 18.97 14.23C18.97 16.16 18.36 17.36 16.97 18.54V20.21C16.97 20.96 16.67 21.25 15.9 21.25H14.42C13.67 21.25 13.41 21.04 13.23 20.3L13 19.35H10.52L10.29 20.3C10.11 21.04 9.85 21.25 9.1 21.25H7.62C6.85 21.25 6.55 20.96 6.55 20.21V18.53L4.07 17.73C2.98 17.38 2.65 16.96 2.65 15.81V14.47C2.65 13.38 2.97 12.91 3.94 12.51Z"
        />
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="7.98" cy="13.2" r="1.13" />
        <path data-fill="cutout" d="M11.54 12.67H15.46" />
      </g>
    </AnimatedIcon>
  );
}
